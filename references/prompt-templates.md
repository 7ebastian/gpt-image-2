# GPT Image 2 — Format Prompt Templates

Copy-ready prompt skeletons for the formats that work reliably. Replace `{bracketed}` placeholders. All templates use the 5-part structure (scene → subject → details → use case → constraints) with line breaks.

---

## 1. Photoreal editorial / candid

```
[SCENE]
{Time of day + location + atmosphere}, e.g., "A florist locking up after light rain at blue hour."

[SUBJECT]
{Person + posture + wardrobe + expression}, e.g., "Tired florist in green apron, half-shutter pulled down, paper bundle of unsold tulips in hand."

[DETAILS]
Wet pavement reflections, mixed cool street light and warm shop light, 50mm feel, film grain, 
natural skin imperfections, fabric wear visible.

[USE CASE]
Editorial street photograph for a magazine feature.

[CONSTRAINTS]
No watermark. No logos. No extra text. Photorealistic, not cinematic-graded.
```

---

## 2. Billboard / signage with exact text

```
[SCENE]
Realistic roadside billboard at sunset.

[SUBJECT]
{Brand} hero shot — product on the right.

[DETAILS]
Headline (EXACT TEXT): "{Your headline here}"
Bold sans serif, centered vertically, high contrast, clean kerning, lots of empty space on left.
Warm sunset gradient sky behind. Subtle highway in background, blurred.

[USE CASE]
Outdoor advertising mockup.

[CONSTRAINTS]
Render text verbatim. No extra words. No duplicate text. No watermark.
```

---

## 3. Terminal screen / retro CRT

```
[SCENE]
{Year}-era CRT monitor displaying {interface type}.

[SUBJECT]
{Application screen with specific menu/content}.

[DETAILS]
Phosphor green text on black background. ASCII banner: "{BANNER TEXT}".
Menu items:
1 {Item 1}
2 {Item 2}
3 {Item 3}
4 {Item 4}
5 {Item 5}
Status line: "{status text}".
Subtle scanline glow, dusty bezel, keyboard out of focus in foreground.

[USE CASE]
Retro UI illustration / nostalgic asset.

[CONSTRAINTS]
No modern UI elements. No watermark. Text legible and verbatim.
```

---

## 4. Storyboard 3×3 grid

For passing into video models like Seedance.

```
[SCENE]
3x3 storyboard grid, 21:9 aspect ratio, white background.

[SUBJECT]
9 sequential panels showing {scene/character action}.

[DETAILS]
Each panel: {shot type} of {character action}. Camera language indicated by arrows in corners.
Panel border: thin black line. Numbered 1–9 in top-left of each panel.
Style: monochromatic grayscale concept art, clean linework, technical-diagram aesthetic, 
no color, soft studio lighting on character.

Panel 1: {wide establishing shot}
Panel 2: {medium close-up of action}
Panel 3: {detail shot}
Panel 4: {reaction beat}
Panel 5: {turning point}
Panel 6: {camera movement reveal}
Panel 7: {emotional beat}
Panel 8: {pre-climax}
Panel 9: {final beat}

[USE CASE]
Reference for video generation in Seedance 2.0.

[CONSTRAINTS]
No color. No text or dialogue inside panels. No extra characters beyond described. 
Same character design across all 9 panels.
```

---

## 5. Brand teardown (thinking mode required)

```
Make a visual brand teardown of {product / URL / company}.

It's a competitive saturated market, work hard.

Include:
- Color palette with hex codes
- Typography hierarchy (display / heading / body)
- Logo lockup variations
- Mood board of 6 reference visuals
- Swag mockups: t-shirt, hoodie, tote bag, sticker pack
- Competitive positioning notes

Layout: editorial brand-deck aesthetic, clean grid, polished hierarchy.
```

Trigger a 60-90 second reasoning pass in ChatGPT/Codex before rendering.

---

## 6. Math / physics explainer

@doodlestein's template — works for any STEM concept.

```
Optimal visual depiction of {theorem / concept} from {field}, 
showing how and why it's true in various scenarios, 
providing excellent visual intuition and motivation; 
beautiful and elegant appearance.

Style: clean academic poster, soft cream background, 
thoughtful typography, mathematical notation accurate, 
arrows and labels for each construction step, 
subtle Bauhaus-meets-Tufte aesthetic.

Use case: classroom-quality educational visual, publishable feel.

Constraints: no decorative clutter, mathematical correctness over visual flair.
```

---

## 7. Compound surrealist

@JohnnyWang8802's em-dash chaining template.

```
{Subject} comes to life — {primary action / state}
— half {state A}, half {state B}
— {tactile texture detail}
— {environment leaking into adjacent space}
— {witnesses' reaction}
hyper-detailed, {Artist A} meets {Artist B}, 
reality fracturing at every boundary.

Use case: surreal art print.
Constraints: no watermark, no signature.
```

---

## 8. OpenGraph card from URL

```
Visit {URL} and create an OG card.

Landscape 1200×630.
Title (EXACT TEXT): "{exact page title}"
Subtitle (EXACT TEXT): "{exact page description, max 12 words}"

Layout:
- Logo top-left, 80px height
- Hero visual right side, occupying ~50% of width
- Subtle gradient background (use brand colors from {URL})
- Title in display weight, subtitle in body weight

Constraints:
Render text verbatim. No watermark. No duplicate text. 
Match brand colors to actual site.
```

Pair with thinking mode for live URL reading.

---

## 9. Character selection screen (game UI)

@kaanakz's template.

```
[SCENE]
A cinematic AAA video game character selection screen for a {dark fantasy / cyberpunk / historical RPG} world.

[SUBJECT]
Character based on the provided reference image (Image 1), 
transformed into a stylized in-game character. 
Face retains general resemblance, NOT exact photoreal copy.

Class: {Imperial Emperor / Battle General / Shadow Assassin / Mystic Scholar}

[DETAILS]
Appearance: highly detailed class-appropriate outfit with cinematic realism. 
Materials rich and tactile (metal, leather, silk, embroidery as appropriate to class).
Pose: confident iconic selection-screen stance, slight angle to camera.
Expression: controlled, charismatic, fitting class archetype.
Background: dark cinematic environment matching class fantasy 
({imperial palace / battlefield / assassin guild}), blurred with depth of field.

UI overlay:
- Left panel — attribute bars: Power, Intelligence, Strategy, Charisma, Discipline (animated-style bars)
- Bottom — 5 skill icons matching class
- Right panel — Ultimate Ability section with cinematic illustration + 2-line description
- Top — class name in display typography

[USE CASE]
Game character select screen mockup.

[CONSTRAINTS]
PRESERVE: facial structure, gaze direction, proportions from Image 1.
No extra characters in frame. No text outside UI elements. No watermark.
```

---

## 10. Magazine spread / infographic

```
[SCENE]
Editorial magazine 2-page spread, landscape orientation.

[SUBJECT]
Feature article about {topic} with {3-6} key facts/sections.

[DETAILS]
Top: hero image, full-width, {wildlife photo / product shot / portrait}.
Headline (EXACT TEXT): "{your headline}"
Subhead (EXACT TEXT): "{2-line subhead}"

Body: 3-column grid with:
- Left: pull quote in large display font
- Center: {N} bulleted facts or stats with icons
- Right: secondary photo + caption

Footer: page numbers and {publication name} masthead.

Color palette: {2-3 colors with hex codes}.
Typography: serif headlines (Caslon-feel), sans body (Univers-feel).

[USE CASE]
Print-ready editorial spread.

[CONSTRAINTS]
Render all text verbatim. Maintain hierarchy. No filler lorem ipsum. 
Photo subjects accurate to topic. No watermark.
```

---

## 11. Children's book page (with character consistency)

For multi-page series, run this prompt as Image 2+ with Image 1 as the anchor.

```
Image 1: anchor character reference (from previous page).

[SCENE]
Storybook page, soft watercolor aesthetic, full-bleed illustration.

[SUBJECT]
{Same character from Image 1} — {action this page}.

[DETAILS]
PRESERVE from Image 1: same face, same {green hooded tunic / outfit description}, 
same color palette, same body proportions.

Setting: {environment for this page}.
Mood: {gentle / wonder / mild challenge}.
Light: warm afternoon, soft shadows.

Body text (EXACT TEXT): "{1-2 sentence story line}"
Placement: bottom third of page, hand-lettered serif, dark brown ink.

[USE CASE]
Children's book interior page.

[CONSTRAINTS]
Character must match Image 1 exactly. No new characters introduced. 
Text legible and verbatim. No watermark.
```

---

## 12. Manga / comic page

```
[SCENE]
{Seinen / shonen / indie} manga page, B&W with screentones, 4-6 panels.

[SUBJECT]
{Character} in {scenario}.

[DETAILS]
Panel layout: irregular for emotional emphasis.
Panel 1: wide establishing — {description}
Panel 2: medium close-up — {action}
Panel 3: extreme close-up on {detail / eye / hand}
Panel 4: reaction shot
Panel 5: full-bleed dramatic moment
[optional] Panel 6: silent beat

Text (EXACT TEXT, in speech bubbles where indicated):
"{line 1}" — Panel 2
"{line 2}" — Panel 4
"{line 3}" — Panel 5

Style: clean linework, moderate screentone density, dramatic shadows, dynamic pose work.

[USE CASE]
Manga interior page.

[CONSTRAINTS]
Reading order right-to-left (Japanese) OR left-to-right (Western). State which.
Same character design across all panels. No watermark.
```

---

## 13. Brand kit + swag (single image)

@venturetwins' pattern — feed a logo or URL.

```
Image 1: logo + color guide (or URL of brand site).

Generate a complete brand kit visualization on a clean cream background.

Include:
- Logo lockup (3 variations: stacked, horizontal, mark-only)
- Color palette swatches with hex codes labeled
- Typography hierarchy preview (display / heading / body sample)
- Swag mockups arranged as flat-lay:
  • Tote bag with logo
  • T-shirt folded
  • Hoodie
  • Sticker pack (3 designs)
  • Notebook with embossed logo
  • Coffee mug
  • Keychain

Layout: editorial flat-lay photography aesthetic, soft natural daylight, 
gentle drop shadows, 50mm feel.

[CONSTRAINTS]
Logo accurate to Image 1. Hex codes labeled and accurate. 
No watermark. Render brand name verbatim everywhere it appears.
```

---

## 14. Product packaging mockup

```
Image 1: product (existing or generated).
Image 2 (optional): brand reference.

[SCENE]
Studio tabletop, neutral seamless backdrop in {color}.

[SUBJECT]
Product from Image 1 in finalized retail packaging.

[DETAILS]
Packaging style: {minimalist / maximalist / luxury / playful}.
Material: {matte cardstock / glossy plastic / glass / aluminum}.
Front face label (EXACT TEXT):
- Brand name: "{BRAND}"
- Product name: "{Product name}"
- Tagline: "{tagline if any}"
- Net weight / size: "{e.g., 12 fl oz / 355 ml}"

Lighting: soft top-down with subtle bounce fill, tabletop reflection.
Photography: 50mm macro, slight 3/4 angle, single product hero.

[USE CASE]
Pre-production retail mockup.

[CONSTRAINTS]
Material reads accurate. All text rendered verbatim. 
Subtle contact shadow only. No watermark. Logo accurate to brand reference.
```

---

## 15. UI mockup (web/app)

```
[SCENE]
Browser window OR mobile device frame, displaying {app name} home screen.

[SUBJECT]
{Type of app} — describe as if already shipped.

[DETAILS]
Layout:
- Top: navigation with logo "{BRAND}" left, [Sign in] button right
- Hero: headline (EXACT TEXT) "{value prop in 5-7 words}"
- Sub-headline (EXACT TEXT): "{1-line description}"
- Primary CTA button (EXACT TEXT): "{action}"
- Below fold: 3-column feature grid, each with icon + 2-word title + 1-line description

Typography: {Inter / SF Pro / system sans} body, slightly heavier display headline.
Color palette: {brand colors with hex}.
Design style: clean, modern SaaS, generous whitespace.

[USE CASE]
Pre-launch product mockup.

[CONSTRAINTS]
Render all text verbatim. Real-feeling UI elements, not concept-art. 
No watermark. No filler lorem ipsum.
```

---

## 16. Virtual try-on (multi-image edit)

```
Image 1: base scene (person to preserve).
Image 2: garment reference (jacket / shoes / hat).

[INSTRUCTION]
Dress the person from Image 1 with the {garment} from Image 2.

[PRESERVE from Image 1]
Face. Skin tone. Body shape. Hands. Hair. Expression. Pose. Background. 
Camera angle. Framing. Lighting direction and quality.

[CHANGE]
Replace only the {existing garment} with the {garment from Image 2}.
Render with realistic fit: natural folds, drape, occlusion, contact shadows on body.

[CONSTRAINTS]
No jewelry. No bags. No text. No logos beyond what's already in Image 2's garment.
Match lighting consistency so the new garment looks naturally worn, not pasted.
```

---

## 17. Style transfer

```
Image 1: content source (subject to preserve).
Image 2: style reference (palette / brushwork / texture to apply).

[INSTRUCTION]
Apply the visual style of Image 2 to the content of Image 1.

[KEEP from Image 1]
Subject identity, composition, framing, all key elements visible.

[APPLY from Image 2]
Color palette, brushwork character, texture quality, lighting mood, 
overall medium feel.

[CONSTRAINTS]
No new objects. No text added. No background substitution. 
Subject from Image 1 must remain recognizable.
```

---

## 18. Object removal

```
Image 1: source image.

[INSTRUCTION]
Remove only the {specific object} from Image 1.

[PRESERVE]
Background. Lighting direction and quality. Other objects. Composition.
Camera angle. Color grading. All text in the image.

[FILL]
Reconstruct the area behind {removed object} naturally, 
matching surrounding texture, lighting, and depth.

[CONSTRAINTS]
No new objects added. No artifacts at the seam. 
No detectable trace of the removal.
```

---

## 19. Lighting / weather change

```
Image 1: source image.

[INSTRUCTION]
Change the lighting/weather of Image 1 to {target condition}.

Target: {golden hour / blue hour / overcast rainy / storm with lightning / 
fresh snow / fog / nighttime with practical lights}.

[PRESERVE]
Subject identity. Geometry. Object placement. Camera angle. Framing. 
All text. All UI overlays.

[CHANGE]
Only environmental lighting: direction, quality, temperature, atmosphere.
Add appropriate atmospheric effects: {wet ground reflections / mist / 
falling snow / lens flares / shadows}.

[CONSTRAINTS]
No new objects. No identity drift. No layout shift.
```

---

## 20. Multi-page document / comic

For sequential narrative with consistent character.

**Page 1 (anchor):**
```
[Standard prompt for page 1, with detailed character description]

This is Page 1 of {N}-page series. Character anchor:
- Face: {detail}
- Outfit: {detail}
- Color palette: {hex codes}
- Body proportions: {description}

Document these clearly visually for use as anchor in subsequent pages.
```

**Pages 2..N:**
```
Image 1: Page {N-1} (the anchor).

[Standard prompt for this page]

PRESERVE from Image 1:
- Same face, same outfit, same color palette, same body proportions
- Same illustration style, same typography style, same panel grid system

CHANGE for this page:
- New scene: {description}
- New action: {action}
- New dialogue (EXACT TEXT): "{lines}"
- New page number: "{N}"
```

---

## Universal closing (append to most prompts)

```
[CONSTRAINTS]
No watermark. No extra text. No duplicate text. No logo drift.
Render all quoted text verbatim.
[For edits: PRESERVE: face, layout, lighting, camera angle.]
```
