# Practitioner Workflows (last-30-days from X)

Field-tested patterns from creators using GPT Image 2 in production. Each is captured verbatim or near-verbatim from public X threads.

---

## @\_OAK200 — Full cinematic pipeline with Scene Sheet system prompt

End-to-end: idea → scene sheet → 3×3 storyboard → upscale → Seedance prompts → generate → edit.

### Step 1 — Drop your idea into this Scene Sheet system prompt

```
Write a cinematic scene prompt using the following structured format:

* SCENE TITLE
* VISUAL FORMAT / STYLE
* LOCATION / ENVIRONMENT
* CAST / CHARACTER NOTES
* SHOT BREAKDOWN
* TONE / EMOTIONAL RHYTHM
* CAMERA / CINEMATIC LANGUAGE
* LIGHTING DESIGN
* SOUND / AUDIO DESIGN
* SCENE OBJECTIVE

Instructions:
* Maintain a professional, film-grade tone suitable for image-to-video or 
  cinematic video generation workflows.
* Use the section headers exactly as written, in bold.
* The output should read like a director's scene sheet or storyboard 
  breakdown, not prose or a traditional script.

SHOT BREAKDOWN — Detailed Rules:
* Construct the scene as a sequence of numbered shots (Shot 1, Shot 2, etc.).
* Each shot must clearly include:
  - Shot type (e.g., extreme close-up, wide shot, medium shot, OTS)
  - Visual action (what is happening in-frame)
  - Character behavior and timing (pauses, reactions, subtle movements)
  - Embedded dialogue, written as quoted lines within the shot where it occurs.
* Dialogue must be minimal, natural, and cinematic — avoid exposition-heavy lines.
* Include micro-beats (silence, hesitation, eye movement, tension shifts).
* Ensure cause-and-effect continuity between shots.
* Emphasize visual storytelling over explanation.

General Creative Direction:
* Use precise cinematic language: framing, lensing, depth of field, blocking, motion.
* Keep writing concise but visually dense.
* Maintain strong pacing and rhythm (tension → pause → release).
* Convey emotion through visual behavior, composition, and timing, not direct explanation.
* The result should be directly usable by a video generation model or film production team.

Scene Input:
[Insert your scene idea here]
```

### Step 2 — Generate 3×3 storyboard from scene sheet

In the same chat:

```
Based on the scene sheet above, generate a 3x3 storyboard grid in 21:9, no text or dialogue.
```

### Step 3 — Pick favorites + upscale

Choose 3 best frames from the 9-panel grid → upscale via Magnific (for realistic skin texture) → use as references.

### Step 4 — Convert scene sheet to Seedance prompts

Pass the scene sheet into a "Seedance 2.0 Prompt Director" GPT or equivalent video prompt tool → get 3 separate 15s clip prompts.

### Step 5 — Generate + edit

Upload upscaled images to Seedance 2.0 → generate 3 clips → edit + upscale to 4K via Magnific Video.

**Why this works**: separating concept (Scene Sheet) from execution (Storyboard) from medium (Seedance) avoids the model having to manage three abstraction levels at once.

---

## @D_studioproject — Numbered-panel trick for video sequence order

Solves the "Seedance generates panels out of order" problem.

### Workflow

1. **Step 1**: Generate base anime page in GPT Image 2 (or Flora AI). Multi-panel layout.
2. **Step 2** (the trick): Open in Photoshop. Label each panel with numbers based on intended sequence order.
3. **Step 3**: Import numbered image into Seedance 2.0. Reinforce sequence in prompt:
   > "Animate the panels in numerical order, panel 1 first."

### Why this works

> "Numbering the scenes helps the model follow the correct sequence instead of guessing. Results are significantly more precise when using numbered sequences compared to leaving it unstructured."

— @D_studioproject

Applies to any video model that takes a multi-panel image. Numbers are visual ordering hints the model parses.

---

## @venturetwins — Brand kit & visual brand teardown

### Brand kit from logo + URL

Trigger:

```
Make a brand kit for [brand name].
Image 1: logo
Image 2: color guide (or URL of brand site)

Generate: logo lockups (3 variations), color palette swatches, 
typography hierarchy preview, swag mockups (tote, t-shirt, hoodie, sticker pack, 
notebook, mug, keychain).

Layout: editorial flat-lay, soft natural daylight, 50mm feel.
```

### Visual brand teardown (90s thinking mode)

The killer prompt:

```
Make a visual brand teardown of [URL or product name].
It's a competitive saturated market, work hard.
```

90 seconds of GPT-5.5 thinking mode → output includes palette analysis with hex codes, typography hierarchy, mood board, swag mockups, competitive positioning notes.

@treadon's variant for ideation:

```
Make a visual brand teardown of a new competing product of your own design.
It's a competitive saturated market, work hard.
```

Generates a hypothetical competitor brand from scratch.

---

## @doodlestein — Math/physics explainer template

Universal STEM visualization formula:

```
Optimal visual depiction of {theorem / concept} from {field} 
(and decomposition / construction / proof of why it's true), 
showing how and why it's true in various scenarios, 
providing excellent visual intuition and motivation; 
beautiful and elegant appearance.
```

Concrete example (Schur's theorem):

```
Optimal visual depiction of Schur's theorem from linear algebra 
(his decomposition) and how and why it's true in various scenarios, 
providing excellent visual intuition and motivation; 
beautiful and elegant appearance.
```

Works for: linear algebra, group theory, topology, calculus, classical mechanics, electromagnetism, quantum mechanics, statistics.

**Pro tip**: append `style: clean Bauhaus-meets-Tufte academic poster` and use the most careful text/diagram setting available for textbook-publishable output.

**Caveat from @johnennis and @ArtichokeArthur**: Sanity-check the mathematical correctness. Some renders contain plausible-looking but inaccurate diagrams. The visual elegance can mask errors.

---

## @DannPetty — Icon → Quiver vectorization

Pipeline:
1. Generate raster icon set in GPT Image 2 (8–16 icons in a single image, consistent style).
2. Upload result to Quiver (free tier available at quiver.com).
3. Quiver vectorizes in 30 seconds → SVG output.
4. Import SVG into Figma as components.

### Prompt for the icon set

```
[SCENE]
Single image, 4×4 grid layout, 16 icons total, white background.

[SUBJECT]
{Theme: e.g., "fitness app icons" / "weather app icons" / "developer tools"}

[DETAILS]
Style: outlined icons, 2px stroke weight, rounded corners (4px radius), 
cool gray (#6B7280) on white. 24×24 pixel canvas per icon, 12-icon grid.
Each icon represents one concept, single foreground element only, 
consistent geometry across the set.

Icon list (one per cell, left-to-right, top-to-bottom):
1. {concept 1}
2. {concept 2}
... [16 total]

[USE CASE]
Source for vectorization in Quiver. Will be processed into SVG components.

[CONSTRAINTS]
Identical stroke weight across all icons. Identical padding. 
No filled shapes (outlines only). No colors beyond the gray.
No text. No labels. Equal cell sizes.
```

---

## @0xInk_ — Game development pipeline

End-to-end indie game asset generation:

```
Concept art (character) → Midjourney
Character refinement → GPT Image 2 with reference image
World frames + UI mockups → GPT Image 2 (multi-image edit)
Motion frames → Seedance 2.0 (image-to-video with last-frame chaining)
Audio + voiceover → ElevenLabs / native Seedance audio
Final edit → CapCut or DaVinci Resolve
```

Single creator can produce AAA-quality trailers. Real-world cost: ~$30-60 per 15-second trailer.

@chiebukuroAI: "Concept art + UI mockup + animation in one pipeline is not a threat, it's already the workflow."

---

## @JohnnyWang8802 — Compound surrealist em-dash chaining

For surreal art prints. Chain visual transformations with em-dashes:

```
{Subject} comes to life — its {feature 1} climbing out of {origin}, 
half their bodies still in {state A}, half fully {state B}, 
{tactile texture detail visible on subject},
the {origin's} background leaking {transformation} into the {target environment},
{witnesses} frozen in {emotion},
hyper-detailed, {Artist A} meets {Artist B}, 
reality fracturing at every boundary.
```

Real example:

```
A baroque oil painting comes to life — its painted figures climbing out of the 
gilded frame into a modern white gallery, half their bodies still in flat 2D paint, 
half fully volumetric 3D humans, brushstrokes visible on their skin, the painting's 
background leaking watercolor clouds into the gallery ceiling, museum visitors 
frozen in shock, hyper-detailed, René Magritte meets Pixar, 
reality fracturing at every boundary.
```

Works because the em-dashes signal "and" with built-in pacing — the model parses each clause as a transformation step rather than competing details.

---

## @AllaAisling — Nested-narrative templates

Single-image prompts that contain a story, where elements transform into other elements.

Example: Seed Packet prompt

```
Epic 3D scene: a weathered seed packet lying open on a potting bench, 
its promise erupting into the garden it describes. 
The illustration on the front becomes real. {PLANT} growing at full scale 
from the paper, roots visible through the packet's base pushing into soil below.

{DETAIL 1} in full bloom at one corner. 
{DETAIL 2} mid-growth at the other, not yet what it will be.
Tiny insects that belong to this plant ({BEE/BUTTERFLY/BEETLE}), hovering at correct scale.

The written instructions on the back become garden calendar:
"sow in spring" manifests as actual spring light.
"full sun" manifests as a single shaft of it, hitting the tallest bloom perfectly.

Scattered seeds between packet and soil each showing their germination stage:
split coat, first root, first shoot, first leaf.

The packet's torn top edge becomes a treeline.
Potting bench surface with soil scatter and water droplets.
Tilt-shift depth of field, greenhouse morning light, 
the packet as the garden it always intended.
```

Pattern: pick a familiar object, then describe how each of its features transforms into a literal version of itself within the same image.

---

## @kaanakz — Game character selection screen

See `prompt-templates.md` § 9 for the full template. The structure:

- **Reference image** of subject (preserved face geometry, not exact photoreal).
- **Class archetype** drives outfit, pose, expression, background.
- **UI overlay** with attribute bars + skill icons + ultimate ability panel.
- All UI text quoted exactly, all class-fantasy elements concrete.

@kaanakz mentioned this works for: Imperial Emperor, Battle General, Shadow Assassin, Mystic Scholar, Warlord, Naval Commander.

---

## @nityeshaga — Educational comics from Claude

Workflow for teaching abstract concepts:

1. Ask Claude to write a comic script about the concept (4–8 pages).
2. Pass each page's script + style anchor to GPT Image 2.
3. Generate page by page, using prior page as `Image 1` reference for character consistency.
4. End result: visual onboarding for technical/abstract concepts.

Example pages from @nityeshaga's "Teaching Skills via Comics":
- pg 1: From Saved Prompts to Superpowers
- pg 2: Anatomy of a Skill — Folders, Not Files
- pg 3: How Skills Fire — Your AI Learned to Read the Menu
- pg 4: An Open Standard — Adopted Everywhere in 6 Months
- pg 5: When to Build a Skill — Trust Your Frustration
- pg 6: Writing Great Skills — The Cheat Sheet
- pg 7: The Skill-Creator Skill — Two Commands Away
- pg 8: Skills Have Memory — That Changes Everything

@hassanscalveta: "comics generated by an agent to teach a concept is the kind of weird new artifact that AI unlocks. who knew the killer use case was visual onboarding"

---

## @plasmakick — OpenGraph card from URL

Single-line trigger:

```
pls visit [URL] and create an OG card.
```

Often gets dimensions wrong on first try (returns 1024×1024 instead of 1200×630). Iterate:

```
Same image but resize to 1200×630 OpenGraph dimensions.
Title and subtitle layout consistent.
```

---

## @balabanosman — Personal color analysis

Single portrait → full seasonal color analysis board.

```
Image 1: portrait photo (person to analyze).

Generate a personal color analysis board.

Include:
- Identified season ({Deep Autumn / Soft Summer / etc.})
- Undertone, contrast, depth analysis
- Recommended palette with hex codes
- Clothing color comparison (flattering vs avoid)
- Color swatch swatches with names

Layout: editorial fashion magazine, soft cream background, 
clean grid, polished hierarchy.

[CONSTRAINTS]
Subject from Image 1 used only for analysis, not displayed prominently.
Hex codes accurate. Render text verbatim.
```

---

## @bigdogtecnology — 4×4 nostalgic vacation grid

Generate fake film-camera vacation grid from scratch:

```
4×4 grid of candid nostalgic photos shot with iPhone of [subject + activity].
Lots of camera shake, amateur framing, occasional out-of-focus shots.
Mixed lighting (some flash, some daylight, some indoor warm).
Slight grain, natural skin imperfections, occasional finger in frame.
Some photos show the same person from different angles.

Use case: 35mm film camera vacation snapshot collection.

Constraints: NOT polished. amateur quality. natural compositions.
No filters. No professional lighting. Mostly natural.
```

---

## @pierregiannone — Single-creator AAA game trailer

Stack:

```
GPT Image 2: characters + concept art + UI mockups
Seedance 2.0: motion clips
Kling 3.0: high-action segments
Higgsfield: orchestration platform
Final edit: CapCut or DaVinci Resolve
```

Result: "Alpine Rush" game concept trailer, ~30 seconds, roughly 4 hours of work.

---

## Cross-cutting patterns

### The "thinking mode" trigger

For any task that benefits from reasoning before generation (brand teardowns, infographics, design analysis):

```
{Your prompt}.
Take time to research, analyze, and reason about structure before generating.
Consider competitive positioning, hierarchy, and audience.
```

This pushes ChatGPT to use thinking mode (60–90 seconds) before image generation.

### The "use as if shipping" frame

For UI mockups, packaging, or product visualization:

```
Describe this product as if it has already shipped to customers.
Focus on layout, hierarchy, real interface elements.
Avoid concept-art language.
```

@_OAK200, @venturetwins, and @0xInk_ all use variants of this frame.

### The reference + transformation pattern

When you want a subject to appear changed but recognizable:

```
Image 1: subject.

Transform subject into {target style/world/era}, but face retains general resemblance —
NOT exact photoreal copy. Reinterpret with high-end {target medium} design.
```

Used by @kaanakz for character selection, @amber_vittoria for stylized portraits.

---

## What practitioners are NOT doing well

From the comments and quote-tweets:

- **Skipping preserve lists** in iterative edits → identity drift
- **Paraphrasing non-Latin scripts** → garbled output
- **Single dense prompt paragraphs** → ignored details
- **Generating at 4K natively** → wasted cost vs upscaling
- **Treating multi-image edit as 1:1 style transfer** → losing the multi-image reasoning advantage

If your prompt contains any of these, audit before submitting.
