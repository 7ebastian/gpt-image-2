# gpt-image-2

A Codex skill for generating and editing images with GPT Image 2 — from single shots to bulk batches of 64 images via the Codex app-server.

## What it does

Gives Codex a structured prompt pattern and batch pipeline for GPT Image 2 generation. Covers posters, brand kits, infographics, UI mockups, comic pages, magazine spreads, multilingual text rendering, storyboards, character sheets, reference-image composites, and bulk batches.

The batch runner (`scripts/codex-app-server-batch.mjs`) connects to the Codex app-server over WebSocket and spawns parallel workers — each generating one image from a JSONL manifest. A 16-worker batch produces 64 images in roughly ten minutes.

## Install

Clone into your Codex skills directory:

```bash
git clone https://github.com/7ebastian/gpt-image-2 ~/.codex/skills/gpt-image-2
```

Or copy manually:

```bash
cp -r gpt-image-2/ ~/.codex/skills/gpt-image-2
```

## Usage

Invoke in Codex:

```
/gpt-image-2
```

For batch generation, the skill will walk you through:

1. Writing prompts as JSONL (one image per line)
2. Running a smoke test (4 images)
3. Scaling up to the full batch

Or run the batch script directly:

```bash
# Start the app-server in a separate terminal
codex app-server --listen ws://127.0.0.1:17876

# Run a 4-image smoke test
node ./scripts/codex-app-server-batch.mjs \
  --project ./my-project \
  --concurrency 2 \
  --smoke 4 \
  --contact-sheet

# Run the full batch
node ./scripts/codex-app-server-batch.mjs \
  --project ./my-project \
  --concurrency 16 \
  --contact-sheet
```

## Prompt pattern

The skill uses labeled sections for structured prompts:

```
[SCENE]: where/when, background, environment
[SUBJECT]: main focus and explanatory story
[DETAILS]: materials, lighting, labels, typography, composition
[USE CASE]: poster, infographic, editorial image, UI mockup, etc.
[CONSTRAINTS]: positive descriptors of the final state
```

For text in images, quote literal text (`"ENGINEERS OF THE WETLAND"`) and ask for it exactly once.

For edits, label inputs by role (`Image 1: base portrait. Image 2: jacket reference.`) and split `CHANGE:` from `PRESERVE:`.

## Batch presets

| Workers | Use |
|---------|-----|
| 2 | Smoke test, conservative batch |
| 4 | Faster smoke after 2-wide succeeds |
| 8 | Full batch after smaller runs succeed |
| 16 | Aggressive full batch |
| 32 | Fast machine, stable connection |
| 64 | Only after smaller runs succeed |

If a run stalls, step down one preset and rerun with `--resume-missing`.

## References

The `references/` directory contains detailed guides:

| File | Topic |
|------|-------|
| `prompt-templates.md` | Ready-to-use prompt templates for common use cases |
| `anti-slop-and-style.md` | Avoiding generic AI aesthetics |
| `text-rendering.md` | Getting reliable text and typography in images |
| `infographics.md` | Data visualization and infographic generation |
| `multi-image-edit.md` | Editing with multiple reference images |
| `negative-prompting-antipattern.md` | Why negative prompts backfire and what to do instead |
| `image-prompt-lab.md` | Capability tests and edge-case exploration |
| `codex-app-server-batch.md` | Detailed batch runner documentation |
| `practitioner-workflows.md` | End-to-end production workflows |
| `editorial-infographic-ability.md` | Editorial and scientific illustration techniques |
| `use-case-taxonomy.md` | Full taxonomy of supported use cases |

## Requirements

- Codex CLI with `codex app-server`
- Active Codex account with built-in image generation enabled
- Node 24+ (for the batch script)
- Python 3 with Pillow (for contact sheets, optional)

## License

MIT
