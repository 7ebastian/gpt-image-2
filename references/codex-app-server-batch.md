# Codex App-Server Batch Generation

Use this path for bulk GPT Image 2 generation inside Codex. It uses Codex built-in image generation through the local app-server and writes image-generation items to disk.

## When to Use

- User asks for 8, 16, 32, or 64 images.
- User asks for batch, bulk, parallel, simultaneous generation, or a smoke test.
- User wants Codex subscription usage rather than a separate generation service.

## Requirements

- Codex CLI with `codex app-server`.
- Active Codex account with built-in image generation enabled.
- Node 24+ or a Node runtime with WebSocket support.
- Prompt JSONL with one image per line:

```jsonl
{"id":"01","filename":"01-example.png","prompt":"[SCENE]: ..."}
{"id":"02","filename":"02-example.png","prompt":"[SCENE]: ..."}
```

## Folder Pattern

Choose the project folder name and location from the workspace context. Prefer a direct, descriptive lowercase folder such as `edge-artifact-evals/` or an existing project family folder. Do not create generic wrapper folders such as `batches/`, `outputs/`, or `generated/` for a single run unless that wrapper is already the workspace convention.

```text
project/
├── prompts/
│   └── batch.jsonl
├── images/
├── contact-sheet/
└── admin/
```

Use the same project folder for the smoke test and the full run. Smoke outputs belong in the same `images/`, `contact-sheet/`, and `admin/` directories; the full run should use `--resume-missing` or `--skip-existing` to keep completed smoke images.

## Run Pattern

Start app-server in a separate terminal:

```bash
codex app-server --listen ws://127.0.0.1:17876
```

Run a smoke test:

```bash
node ./scripts/codex-app-server-batch.mjs \
  --project "/path/to/project" \
  --concurrency 2 \
  --smoke 4 \
  --contact-sheet
```

Run the full batch:

```bash
node ./scripts/codex-app-server-batch.mjs \
  --project "/path/to/project" \
  --concurrency 16 \
  --contact-sheet
```

## Presets

| Preset | Use |
|---|---|
| 2 | reliable smoke test and conservative full batch |
| 4 | faster smoke test after a 2-wide pass succeeds |
| 8 | faster full batch after smaller runs succeed |
| 16 | aggressive full batch |
| 32 | fast machine and stable connection |
| 64 | only after smaller runs succeed |

If a run stalls or fails, reduce one preset and rerun with `--resume-missing`.

```bash
node ./scripts/codex-app-server-batch.mjs \
  --project "/path/to/project" \
  --concurrency 2 \
  --resume-missing \
  --contact-sheet
```

## Guardrails

- Keep prompts self-contained; each worker gets only one prompt.
- Use `effort: "low"` for fixed prompts unless the user wants heavy reasoning.
- Do not ask workers to run shell commands or browse.
- Save generated images from `imageGeneration` items, not screenshots.
- Keep run logs in `admin/`.
- Use an escalated/outside-sandbox command when connecting to `127.0.0.1:17876`, because sandboxed shells may not reach the local app-server socket.
