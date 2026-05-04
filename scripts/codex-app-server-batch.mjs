#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";

const DEFAULT_URL = "ws://127.0.0.1:17876";

function parseArgs(argv) {
  const args = {
    appServerUrl: process.env.CODEX_APP_SERVER_URL ?? DEFAULT_URL,
    concurrency: 2,
    smoke: 0,
    contactSheet: false,
    skipExisting: false,
    timeoutMs: 15 * 60_000,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = () => {
      const value = argv[++i];
      if (!value) throw new Error(`Missing value for ${arg}`);
      return value;
    };

    if (arg === "--project") args.project = next();
    else if (arg === "--prompts") args.prompts = next();
    else if (arg === "--out") args.out = next();
    else if (arg === "--admin") args.admin = next();
    else if (arg === "--app-server-url") args.appServerUrl = next();
    else if (arg === "--concurrency") args.concurrency = Number.parseInt(next(), 10);
    else if (arg === "--smoke") args.smoke = Number.parseInt(next(), 10);
    else if (arg === "--timeout-minutes") args.timeoutMs = Number.parseInt(next(), 10) * 60_000;
    else if (arg === "--contact-sheet") args.contactSheet = true;
    else if (arg === "--skip-existing" || arg === "--resume-missing") args.skipExisting = true;
    else if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  if (!args.project) throw new Error("Required: --project");
  args.project = path.resolve(args.project);
  args.prompts = path.resolve(args.prompts ?? path.join(args.project, "prompts", "batch.jsonl"));
  args.out = path.resolve(args.out ?? path.join(args.project, "images"));
  args.admin = path.resolve(args.admin ?? path.join(args.project, "admin"));

  if (![1, 2, 4, 8, 16, 32, 64].includes(args.concurrency)) {
    throw new Error("--concurrency must be one of 1, 2, 4, 8, 16, 32, 64");
  }
  if (args.smoke < 0) throw new Error("--smoke must be 0 or greater");

  return args;
}

function printHelp() {
  console.log(`Usage:
node codex-app-server-batch.mjs --project DIR [options]

Options:
  --prompts FILE          JSONL prompts file. Defaults to PROJECT/prompts/batch.jsonl
  --out DIR              Output image directory. Defaults to PROJECT/images
  --admin DIR            Run-log directory. Defaults to PROJECT/admin
  --app-server-url URL   WebSocket URL. Defaults to ${DEFAULT_URL}
  --concurrency N        Concurrent image workers: 1,2,4,8,16,32,64. Defaults to 2
  --smoke N              Run only first N prompts for a smoke test. Use 4 for first pass
  --timeout-minutes N    Per-image timeout. Defaults to 15
  --contact-sheet        Create contact-sheet/contact-sheet.jpg after completion
  --skip-existing        Skip jobs whose output filename already exists
  --resume-missing       Alias for --skip-existing

Prompt JSONL format:
  {"id":"01","filename":"01-example.png","prompt":"[SCENE]: ..."}
`);
}

function textInput(text) {
  return {
    type: "text",
    text,
    text_elements: [{ byteRange: { start: 0, end: Buffer.byteLength(text) }, placeholder: null }],
  };
}

function buildTurnPrompt(job) {
  return `Generate exactly one image using Codex built-in image generation.

Transport constraints:
- Use the built-in image generation capability available inside this Codex app-server session.
- Keep generation inside Codex.
- Do not use external generation services, credentials, browser automation, shell commands, or network calls.
- The batch runner will save the image result as: ${job.filename}

Image prompt:
${job.prompt}

After the image generation finishes, reply only with: DONE ${job.filename}`;
}

class AppServerClient {
  constructor(url) {
    this.url = url;
    this.nextId = 0;
    this.pending = new Map();
    this.handlers = new Set();
    this.ws = null;
  }

  async connect() {
    this.ws = new WebSocket(this.url);
    this.ws.onmessage = (event) => this.handleMessage(event);
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error("Timed out connecting to app-server")), 10_000);
      this.ws.onopen = () => {
        clearTimeout(timeout);
        resolve();
      };
      this.ws.onerror = () => {
        clearTimeout(timeout);
        reject(new Error(`Could not connect to ${this.url}`));
      };
    });
  }

  onNotification(handler) {
    this.handlers.add(handler);
    return () => this.handlers.delete(handler);
  }

  handleMessage(event) {
    const message = JSON.parse(event.data);
    if (message.id != null && this.pending.has(message.id)) {
      const { resolve, reject } = this.pending.get(message.id);
      this.pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message ?? JSON.stringify(message.error)));
      else resolve(message.result);
      return;
    }
    if (message.method) {
      for (const handler of this.handlers) handler(message);
    }
  }

  request(method, params) {
    const id = ++this.nextId;
    this.ws.send(JSON.stringify({ jsonrpc: "2.0", id, method, params }));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
    });
  }

  close() {
    for (const { reject } of this.pending.values()) {
      reject(new Error("app-server connection closed"));
    }
    this.pending.clear();
    this.ws?.close();
  }
}

async function readJobs(promptsPath, smoke) {
  const text = await fs.readFile(promptsPath, "utf8");
  const jobs = text
    .split("\n")
    .filter(Boolean)
    .map((line, index) => {
      const job = JSON.parse(line);
      if (!job.id) job.id = String(index + 1).padStart(2, "0");
      if (!job.filename) throw new Error(`Prompt ${job.id} missing filename`);
      if (!job.prompt) throw new Error(`Prompt ${job.id} missing prompt`);
      return job;
    });
  return smoke > 0 ? jobs.slice(0, smoke) : jobs;
}

async function saveGeneratedImage(item, outputPath) {
  if (item.savedPath) {
    await fs.copyFile(item.savedPath, outputPath);
    return { source: "savedPath", bytes: (await fs.stat(outputPath)).size };
  }

  const result = item.result;
  if (!result || typeof result !== "string") {
    throw new Error("Image generation completed without a string result or savedPath");
  }

  const dataUrl = result.match(/^data:image\/([a-zA-Z0-9.+-]+);base64,(.+)$/);
  const base64 = dataUrl ? dataUrl[2] : result;
  await fs.writeFile(outputPath, Buffer.from(base64, "base64"));
  return { source: dataUrl ? "dataUrl" : "base64", bytes: (await fs.stat(outputPath)).size };
}

async function runJob(job, args) {
  const client = new AppServerClient(args.appServerUrl);
  const outputPath = path.join(args.out, job.filename);
  const record = {
    id: job.id,
    filename: job.filename,
    outputPath,
    status: "started",
    threadId: null,
    turnId: null,
    imageItems: [],
    agentMessages: [],
    startedAt: new Date().toISOString(),
  };

  try {
    await client.connect();
    let timeout;
    let unsubscribe = () => {};
    const turnCompleted = new Promise((resolve, reject) => {
      timeout = setTimeout(() => reject(new Error(`Timed out waiting for ${job.filename}`)), args.timeoutMs);
      unsubscribe = client.onNotification(async (message) => {
        try {
          if (message.method === "item/completed") {
            const { item, threadId, turnId } = message.params;
            if (threadId !== record.threadId) return;
            if (item.type === "imageGeneration") {
              const saved = await saveGeneratedImage(item, outputPath);
              record.imageItems.push({
                id: item.id,
                status: item.status,
                revisedPrompt: item.revisedPrompt ?? null,
                saved,
              });
            }
            if (item.type === "agentMessage") record.agentMessages.push(item.text);
            if (turnId) record.turnId = turnId;
          }
          if (message.method === "turn/completed" && message.params.threadId === record.threadId) {
            clearTimeout(timeout);
            resolve(message.params.turn);
          }
        } catch (error) {
          clearTimeout(timeout);
          reject(error);
        }
      });
    });

    await client.request("initialize", {
      clientInfo: { name: "codex-image-batch", title: "Codex Image Batch", version: "0.1.0" },
      capabilities: { experimentalApi: true },
    });

    const started = await client.request("thread/start", {
      cwd: args.project,
      experimentalRawEvents: true,
      persistExtendedHistory: true,
      config: { "features.image_generation": true },
    });

    record.threadId = started.thread.id;
    const turn = await client.request("turn/start", {
      threadId: record.threadId,
      input: [textInput(buildTurnPrompt(job))],
      effort: "low",
    });
    record.turnId = turn.turn.id;

    const completedTurn = await turnCompleted;
    record.completedAt = new Date().toISOString();
    record.status = record.imageItems.length > 0 ? "completed" : "completed_without_image";
    record.turnStatus = completedTurn.status;
    return record;
  } finally {
    client.close();
  }
}

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function filterExistingJobs(jobs, args) {
  if (!args.skipExisting) return jobs;
  const missing = [];
  for (const job of jobs) {
    const outputPath = path.join(args.out, job.filename);
    if (await fileExists(outputPath)) {
      console.log(`[skip] ${job.id} ${job.filename} already exists`);
    } else {
      missing.push(job);
    }
  }
  return missing;
}

async function runWithConcurrency(jobs, args) {
  const results = [];
  let index = 0;

  async function worker() {
    while (index < jobs.length) {
      const job = jobs[index++];
      console.log(`[start] ${job.id} ${job.filename}`);
      try {
        const result = await runJob(job, args);
        results.push(result);
        console.log(`[done] ${job.id} ${result.status} ${result.outputPath}`);
      } catch (error) {
        const outputPath = path.join(args.out, job.filename);
        const failed = {
          id: job.id,
          filename: job.filename,
          outputPath,
          status: "failed",
          error: error instanceof Error ? error.message : String(error),
          completedAt: new Date().toISOString(),
        };
        results.push(failed);
        console.error(`[fail] ${job.id} ${failed.error}`);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(args.concurrency, jobs.length) }, () => worker()));
  return results.sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function runContactSheet(project) {
  return new Promise((resolve) => {
    const code = `
from PIL import Image, ImageOps, ImageDraw, ImageFont
from pathlib import Path
root = Path(${JSON.stringify(project)})
images = sorted((root / 'images').glob('*.png'))
out = root / 'contact-sheet' / 'contact-sheet.jpg'
out.parent.mkdir(parents=True, exist_ok=True)
thumb_w, thumb_h = 480, 320
pad, label_h, cols = 28, 44, 2
rows = max(1, (len(images) + cols - 1) // cols)
sheet = Image.new('RGB', (cols * thumb_w + (cols + 1) * pad, rows * (thumb_h + label_h) + (rows + 1) * pad), '#f4f1ea')
draw = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 18)
except Exception:
    font = ImageFont.load_default()
for i, img_path in enumerate(images):
    row, col = divmod(i, cols)
    x = pad + col * (thumb_w + pad)
    y = pad + row * (thumb_h + label_h + pad)
    with Image.open(img_path) as im:
        thumb = ImageOps.contain(im.convert('RGB'), (thumb_w, thumb_h))
    frame = Image.new('RGB', (thumb_w, thumb_h), 'white')
    frame.paste(thumb, ((thumb_w - thumb.width)//2, (thumb_h - thumb.height)//2))
    sheet.paste(frame, (x, y))
    draw.text((x, y + thumb_h + 12), img_path.stem, fill='#161616', font=font)
sheet.save(out, quality=92)
print(out)
`;
    const child = spawn("python3", ["-c", code], { stdio: "inherit" });
    child.on("close", () => resolve());
  });
}

const args = parseArgs(process.argv.slice(2));
await fs.mkdir(args.out, { recursive: true });
await fs.mkdir(args.admin, { recursive: true });
const jobs = await filterExistingJobs(await readJobs(args.prompts, args.smoke), args);
const results = await runWithConcurrency(jobs, args);
const runLog = path.join(args.admin, `run-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
await fs.writeFile(runLog, JSON.stringify({ ...args, results }, null, 2));

if (args.contactSheet) await runContactSheet(args.project);

const failures = results.filter((result) => result.status !== "completed");
console.log(`Wrote run log: ${runLog}`);
if (failures.length > 0) {
  console.error(`${failures.length} job(s) did not produce an image.`);
  process.exitCode = 1;
}
