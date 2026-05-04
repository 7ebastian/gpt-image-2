---
name: gpt-image-2
description: >
  This skill should be used when the user asks to "generate images", "create a poster", "make a brand kit", "batch generate 64 images", "create an infographic", "generate a character sheet", "make a storyboard", or any image generation task using GPT Image 2 / ChatGPT Images 2.0 through Codex built-in image generation. Covers posters, brand kits, infographics, UI mockups, comic pages, thumbnails, magazine spreads, multilingual text rendering, storyboards, character sheets, reference-image composites, and bulk batches of 8/16/32/64 images via Codex app-server.
metadata:
  openclaw:
    emoji: "🎨"
    tags:
      - image-generation
      - gpt-image-2
      - codex-app-server
      - prompt-engineering
      - design
      - batch-generation
---

# GPT Image 2

Generate and edit images with GPT Image 2 inside Codex. Keep generation inside the active session with the app's native image tools and app-server batch runner.

## Core Rule

Generate images with the built-in image generation capability in the active Codex session. For batches, run the bundled app-server runner instead of generating images one at a time.

If the user explicitly requests high-resolution external generation or a provider-specific workflow, stop using this skill and defer to the dedicated provider skill.

## Prompt Pattern

Use labeled sections:

```text
[SCENE]: where/when, background, environment
[SUBJECT]: main focus and explanatory story
[DETAILS]: materials, lighting, labels, typography, composition
[USE CASE]: poster, infographic, editorial image, UI mockup, storyboard, etc.
[CONSTRAINTS]: positive descriptors of the final state
```

For text in images:

- Quote literal text: `"ENGINEERS OF THE WETLAND"`.
- Paste exact glyphs for non-Latin scripts.
- Keep labels short.
- Ask for text once: `Render text exactly once, verbatim.`

For edits and reference-image composites:

- Label inputs by role: `Image 1: base portrait. Image 2: jacket reference.`
- Split `CHANGE:` and `PRESERVE:`.
- Repeat preserve details on every revision.

## Batch Generation

Use `scripts/codex-app-server-batch.mjs` when the user asks for:

- 8, 16, 32, or 64 images
- “batch”, “bulk”, “parallel”, or “simultaneously”
- “Codex app-server”, “built-in image generation”, or “use my Codex subscription”
- a first 4-image smoke test

Workflow:

1. Create one context-aware project folder with `prompts/`, `images/`, `contact-sheet/`, and `admin/`.
2. Write prompts as JSONL: one object per line with `id`, `filename`, and `prompt`.
3. Run a 4-image smoke test first unless the user explicitly skips it.
4. Review the smoke outputs with a contact sheet.
5. Run the full batch at the chosen preset: `8`, `16`, `32`, or `64`.
6. If unstable, step down one preset and resume: `64 -> 32 -> 16 -> 8`.
7. Save images with stable descriptive names and write a run log.

Folder naming and placement:

- Put the project folder where it naturally belongs in the current workspace. Prefer an existing project family or a direct root-level project folder over a generic wrapper.
- Use lowercase kebab-case filesystem names: `edge-artifact-evals`, `editorial-range`, `brand-kit-v2`.
- Do not add arbitrary parent folders such as `batches/`, `outputs/`, or `generated/` unless the workspace already uses that parent as a clear convention for this exact type of work.
- Do not add date suffixes unless needed to distinguish repeated runs or the user asks for dated archives.
- Keep smoke-test outputs in the same `images/`, `contact-sheet/`, and `admin/` folders as the full run; resume missing images instead of creating a separate smoke folder.
- Use descriptive lowercase filenames with numeric prefixes for ordering: `01-cross-stitched-python.png`.

Example:

```bash
codex app-server --listen ws://127.0.0.1:17876
node ./scripts/codex-app-server-batch.mjs \
  --project "/path/to/project" \
  --prompts "/path/to/project/prompts/batch.jsonl" \
  --out "/path/to/project/images" \
  --concurrency 16 \
  --smoke 4 \
  --contact-sheet
```

The app-server command must be running while the batch script runs. The script uses Codex subscription usage through the app-server and saves generated image items to disk.

## References

- Infographics: read `references/infographics.md`
- Prompt templates: read `references/prompt-templates.md`
- Image prompt lab / capability tests: read `references/image-prompt-lab.md`
- Text rendering: read `references/text-rendering.md`
- Multi-image edits: read `references/multi-image-edit.md`
- App-server batching: read `references/codex-app-server-batch.md`
- Negative prompting: read `references/negative-prompting-antipattern.md`
- Style guidance: read `references/anti-slop-and-style.md`

## Red Flags

Stop and rework when:

- The prompt contains vague praise without concrete visual facts.
- Literal text is not quoted.
- Non-Latin text is paraphrased instead of pasted as glyphs.
- An edit prompt lacks a preserve list.
- Reference images are not labeled by index and role.
- The prompt uses negative phrasing such as `no`, `not`, `without`, `avoid`, `exclude`, or `omit`; rewrite as positive desired-state descriptors.

## Video Workflows

For video workflows, generate stills, character sheets, location plates, or storyboard grids here first, then hand those artifacts to a video generation skill or API (e.g., Seedance, Kling, fal.ai).
