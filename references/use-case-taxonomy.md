# GPT Image 2 — Use Case Taxonomy

The breadth. What GPT Image 2 can do that previously required 5+ specialized tools or a designer. Grouped by domain. Each entry has the trigger keywords, the prompt seed, and the key gotcha.

---

## Print & Editorial

### Posters

| Style | Trigger keywords | Key constraint |
|---|---|---|
| Bauhaus | "bold typography, geometric forms, primary colors, asymmetric grid" | name 2–3 specific colors |
| Czech surrealist | "surrealist retro poster, contemplative face transformed into mindscape" | one focal symbolism only |
| French New Wave | "torn-paper collage, bold typography, red blue black cream, cinematic portraits" | layered tactile texture |
| Modernist editorial | "editorial layout, bold geometric shapes, blocks of text, polished hierarchy" | 5-part structure with use case |
| Bauhaus minimalist | "geometric forms only, single accent color, generous whitespace" | resist adjective stacking |

### Magazine spreads

Two-page editorial layouts with hero photo, headline, pull quote, fact callouts, sidebars.

Trigger: "magazine spread", "editorial 2-page layout"
Use: feature articles, lifestyle pieces, fact-vs-myth callouts (e.g., wildlife conservation)
Key constraint: declare grid structure upfront. Use the most careful text-rendering setting available for body text.

### Book covers and book stacks

Generate single covers OR shelves of related covers in multilingual scripts.

Trigger: "book cover", "bookstore display", "stack of books"
Use: multilingual cover variants for a single book, fictional library aesthetic
Constraint: paste exact title text in target language glyphs.

### Academic posters

Reimagine research papers as conference-style infographics.

Trigger: "academic poster", "conference infographic", "publication-ready spread"
Use: turn dense PDFs into one-glance visuals with motivation/method/results/impact sections
Constraint: reasoning first helps; use the most careful diagram/text setting available for math notation.

### Print-ready files

Bookmarks, business cards, packaging dielines with bleed/trim/safe-margin guides.

Trigger: "print-ready", "bleed and trim guides", "production layout"
Constraint: declare guide line colors and margin widths.

### Handwritten notebook pages

Realistic pencil-on-lined-paper with student-style writing.

Trigger: "handwritten notebook page", "school notes"
Use: educational illustrations, fictional documents, historical artifacts
Constraint: pencil thickness and slant must be specified for legibility.

---

## Brand & Marketing

### Brand kits from URL

Pass a URL or logo + color guide → full identity package.

Trigger: "brand kit", "brand identity", "brand guidelines visualization"
Use: rapid identity prototyping for new ventures, swag mockups, brand audits
Constraint: feed actual logo as reference image; thinking mode for URL crawl.

### Brand teardowns (thinking mode)

90-second reasoning pass producing palette + typography + mood board + competitive positioning.

Trigger phrase: `"Make a visual brand teardown of [URL]. It's a competitive saturated market, work hard."`
Use: rapid brand strategy, competitive analysis, agency pitches
Constraint: use a reasoning pass before rendering.

### Product packaging mockups

Photorealistic packaging with accurate label rendering.

Trigger: "packaging mockup", "retail-ready package shot"
Use: pre-production validation, brand presentations, e-commerce previews
Constraint: studio tabletop lighting; quote all label copy verbatim.

### Streetwear / fashion campaigns

Editorial product shots with environmental staging.

Trigger: "streetwear campaign", "fashion editorial campaign"
Use: brand moodboards, lookbook prototyping
Constraint: model identity needs reference image; describe garment construction not just style.

### Hospitality / travel brochures

Multi-panel cultural campaigns (e.g., Korean hanok, Tuscan villa).

Trigger: "hospitality campaign", "travel brochure", "destination luxury"
Use: market-ready travel ads with native-script cultural typography
Constraint: paste local-language headlines as exact glyphs.

### OpenGraph cards (from URL)

Direct: `"pls visit [URL] and create an OG card"`.

Trigger: "OG card", "OpenGraph image", "social share preview"
Use: rapid social-share asset generation for blog posts, products, tools
Output: 1200×630 landscape; logo top-left, hero visual right.
Constraint: title and subtitle in exact text quotes.

### YouTube thumbnails

High-impact 16:9 thumbnails with face + bold text overlay.

Trigger: "YouTube thumbnail"
Use: video creators, tutorial content
Constraint: text in 1–3 words MAX, ALL CAPS, high contrast against background.

### Ad variations

Generate 4+ variants of a single ad in one batch for iteration.

Trigger: "ad variations", "creative variants", "A/B ad set"
Constraint: variation only; same headline + product across all 4.

---

## UI & Product Design

### App / web UI mockups

Photorealistic interface mockups described as if shipping.

Trigger: "UI mockup", "app screen", "product mockup"
Use: pitch decks, onboarding presentations, design exploration
Constraint: describe components by interface noun ("nav bar", "primary CTA"), not concept-art language.

### Game UI / character selection screens

Full game UI with attribute panels, skill grids, ability descriptions.

Trigger: "character selection screen", "game UI mockup", "RPG interface"
Use: indie game prototyping, concept presentations
Constraint: state HUD elements explicitly; lock character identity when based on ref.

### Slide decks

Use a landscape composition and the most careful text-rendering setting available for legible body text.

Trigger: "slide", "presentation slide", "conference slide"
Use: pitch decks, lecture slides
Constraint: declare slide hierarchy (title / subtitle / body / footer); all real text in quotes.

### Design.md → website mockup

Pass a design.md file → full site mockup.

Trigger: "design system rendered", "site mockup from design tokens"
Use: design system validation, stakeholder previews
Constraint: ZhiZhouHuang's pattern — thinking mode helps the model interpret token specs.

### Vector source for icon sets

Generate raster icon set → vectorize via Quiver or Adobe.

Trigger: "icon set", "vector icons"
Use: app design systems, presentation icons
Workflow: GPT Image 2 (raster) → Quiver vectorize (free) → Figma component
Constraint: maintain consistent stroke width, geometry, padding across the set.

---

## Comics & Narrative

### Manga pages (multiple genres)

Seinen (introspective adult), shonen (action), donghua/wuxia (Chinese fantasy action), indie.

Trigger: "manga page", "shonen", "seinen", "donghua", "wuxia"
Use: storytelling, fan content, narrative prototypes
Constraint: state reading direction (R-to-L for Japanese, L-to-R for Western); B&W with screentones unless full color requested.

### Indie comic pages

Modern color comic with reflective dialogue, urban panels.

Trigger: "indie comic page", "graphic novel page"
Use: webcomic content, narrative experimentation
Constraint: muted colors > saturated for emotional pages; dialogue in quotes only.

### Vintage comic / retro print

Spud & Garlic style — playful character + retro print texture + travel adventure.

Trigger: "vintage comic", "retro print comic", "playful character storytelling"
Use: branded mascot content, lifestyle storytelling
Constraint: panel borders should feel slightly weathered; halftone if requested.

### Children's books with character consistency

Multi-page picture books with identical character across pages.

Trigger: "children's book page", "storybook illustration"
Use: kids content, brand mascots, education
Workflow: page 1 establishes anchor → pages 2..N use page 1 as Image 1 reference
Constraint: repeat anchor details every prompt; single character design lock.

### Educational comics (the @nityeshaga pattern)

Use Claude or GPT to write comic script → GPT Image 2 to render pages.

Trigger: "educational comic", "concept-teaching comic"
Use: technical onboarding, complex topic explanation
Output: typically 4–8 page series with consistent character/style anchor.

### Storyboards (3×3 / 4×4 grids)

For video pre-production. Use 21:9 for cinematic widescreen.

Trigger: "storyboard grid", "21:9 storyboard"
Use: feeds into Seedance/Veo/Kling for video gen
Constraint: numbered panels in top-left for sequence reinforcement (D_studioproject's trick).

---

## Photography & Realism

### Cinematic candid portraits

Coastal overlooks, foggy roadsides, street corners.

Trigger: "candid cinematic portrait", "casual environmental portrait"
Use: stock-style lifestyle imagery, narrative content
Constraint: subject NOT looking at camera (looking away or down) for "candid" feel.

### Party / event flash photography

Late-night flash with film-camera grain, blown-out highlights.

Trigger: "flash photo", "film camera party snapshot"
Use: stock event imagery, social content
Constraint: harsh flash + grain are the look; resist "polished".

### 35mm B&W documentary

Subway, sidewalk, streetscape with film grain.

Trigger: "35mm B&W", "documentary photography", "Cartier-Bresson feel"
Use: editorial illustration, narrative content
Constraint: no artificial lighting; available light only.

### Surreal / uncanny portraits

Deadpan + eccentric styling + dreamlike sets.

Trigger: "surreal portrait", "deadpan eccentric", "uncanny realism"
Use: art prints, magazine editorials, zines
Constraint: ONE strange element keeps the photo grounded; multiple = kitsch.

### Atmospheric uncanny scenes

Two near-identical figures in fog, psychological ambiguity.

Trigger: "uncanny atmospheric", "psychologically charged", "doppelganger"
Use: editorial fiction illustration, conceptual photography
Constraint: minimal description preserves ambiguity; over-prompting kills the effect.

### Panoramic city scenes

Wide aspect ratio (21:9) with native multilingual signage.

Trigger: "panoramic city", "wide cityscape with signage"
Use: travel content, multicultural illustrations
Constraint: paste exact local-language signage as glyphs.

### Vacation reels / nostalgic snapshots

4×4 grid of iPhone-shake candids.

Trigger: "vacation grid", "nostalgic candid grid", "iPhone amateur framing"
Use: lifestyle content, travel marketing, social posts
Constraint: "lots of camera shake, amateur framing" — explicit anti-polish.

### Personal color analysis boards

Single portrait → palette + comparison chart + recommendations.

Trigger: "color analysis", "personal palette guide", "seasonal color analysis"
Use: lifestyle / fashion content
Constraint: single source portrait as Image 1; declare seasonal target.

### High fashion editorials

Sculptural designer gowns, dramatic poses, minimalist sets.

Trigger: "high fashion editorial", "sculptural fashion", "minimalist couture"
Use: lookbooks, brand mood, fashion illustration
Constraint: garment construction described in detail; environment minimal.

### Retro 2000s computer lab

CRT monitors, dated timestamps, classroom tech.

Trigger: "retro 2000s", "early-2000s classroom", "CRT classroom"
Use: nostalgia content, historical re-creation
Constraint: specify approximate year for accuracy.

---

## Information & Education

### Infographics (general)

Multi-stage explanation with arrows, icons, callouts.

Trigger: "infographic", "explainer graphic"
Use: education, marketing, social media
Constraint: declare structure upfront (number of stages, ordering, captions); use the most careful text-rendering setting available.

### Math / physics explainers

@doodlestein's template works for any STEM concept.

Trigger: "math visualization", "physics explainer", "STEM concept diagram"
Use: education content, visual learning
Template: "Optimal visual depiction of {concept} from {field}, providing excellent visual intuition and motivation; beautiful and elegant appearance."
Constraint: use the most careful diagram/text setting available for notation; sanity-check correctness.

### Design trend boards

Multi-panel visual trend analysis (e.g., 6 design trends for 2025).

Trigger: "design trends", "trend board", "moodboard"
Use: agency presentations, brand strategy, creative direction
Constraint: declare number of trends + name each; let model invent visuals.

### Game tutorial / instruction reference sheets

4×4 numbered grid showing character moves, abilities, controls.

Trigger: "instruction sheet", "tutorial reference", "move list"
Use: game design, app onboarding
Constraint: monochromatic technical-diagram aesthetic; arrows for motion direction.

### Maps with legends

Stylized maps with statistics, boundaries, points of interest.

Trigger: "stylized map", "infographic map"
Use: education, reporting, travel content
Constraint: simplification level explicit ("schematic" vs "topographic").

---

## Multimodal & Compositional

### Character reference sheets

Anime-style turnaround poses, ability icons, expression sheets.

Trigger: "character reference sheet", "character turnaround", "model sheet"
Use: comic prep, game character design, narrative IP
Constraint: 3-4 angles minimum (front, ¾, side, back); same lighting and outfit across all.

### Multi-character scenes

Consistent identity across many panels via anchor reference.

Trigger: "consistent characters", "multi-character scene"
Constraint: each character's anchor detail repeated in every prompt.

### Product compositing

Product from Image 1 placed naturally in scene from Image 2.

Trigger: "place product in scene", "product compositing", "lifestyle product shot"
Use: e-commerce, product marketing
Constraint: match perspective + lighting + scale + shadows explicitly.

### Virtual try-on

Image 1: person. Image 2: garment. Output: person wearing garment.

Trigger: "virtual try-on", "outfit swap"
Use: e-commerce, fashion concept testing
Constraint: explicit preserve list (face, body, pose, background, lighting); change ONLY the garment.

### Style transfer

Image 1: content. Image 2: style. Output: Image 1 content rendered in Image 2 style.

Trigger: "apply style of", "style transfer"
Use: artistic experimentation, branded illustration
Constraint: keep subject from Image 1, apply only style of Image 2; no new elements.

### Scene-from-stills

Multiple random photos → coherent narrative output.

Trigger: "make a story from these photos", "cinematic from stills"
Use: travel reels, event recap, family stories
Constraint: identify common subject and theme across stills before generating.

---

## What GPT Image 2 is NOT optimal for

Use these alternatives instead:

| Need | Better tool |
|---|---|
| Hyper-real faces from a single LinkedIn photo | Flux 2 with LoRA training |
| Anime/manga style (specifically) | Nano Banana Pro |
| Photoreal with extreme physical accuracy (fluid sims, hair physics) | Flux 2 |
| Live video (not stills) | Seedance 2.0 or Veo 3.1 |
| 3D model assets | Tripo or Meshy |
| Vector-native icons (no rasterization round-trip) | Recraft V3 |
| Native 4K HD photorealism without upscale | Flux 2 Pro at 4K |

---

## The bottom line

GPT Image 2's edge is breadth + text rendering + multi-reference reasoning + thinking mode. If your task involves:
1. Text in the image
2. Multiple input references combined intelligently
3. Reasoning about layout/structure (infographic, slide, brand kit)
4. Multilingual scripts
5. Multi-page narrative consistency

**→ GPT Image 2 is the right tool.**

If your task is "make a visually stunning single image of a single subject with no text," other models may give a more polished single output but lose the reasoning + composition advantages.
