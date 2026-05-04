# Anti-Slop & Style Language

GPT Image 2 was trained on real photographs and design files. It rewards specific visual facts and punishes adjective stacking. This is the file to read before committing prompts to production.

---

## The fundamental swap

| Avoid | Use instead |
|---|---|
| stunning / incredible / epic / masterpiece / gorgeous | concrete visual facts |
| "hyper-realistic" / "photorealistic" alone | "visible pores, fabric weave, natural imperfections, film grain" |
| "minimalist, luxury, cinematic" stack | "cream background, heavy black sans serif, asymmetrical type block" |
| "cinematic mood" without specifics | "transit kiosk, fluorescent buzz, wet pavement, blue-hour cool grade" |
| Camera-spec dumps ("Sony A7IV, f/1.4, 24-70 GM") | photographer-style: "shallow depth, eye-level, golden hour bounce" |
| "8K, ultra detail, masterpiece quality" | clean output description matching use case |
| "best quality, highest detail" | task-appropriate quality (low/medium/high parameter) |

---

## Why it matters

The model sees adjective stacks as noise. When you say "stunning, incredible, hyper-realistic, 8K masterpiece, ultra-detailed, beautiful, gorgeous portrait of a woman," the model has 7 modifiers competing for influence. Result: averaged, generic output.

When you say "documentary 35mm portrait of a woman in a cream linen blouse, blue-hour overcast light, slight film grain, natural skin texture with visible pores," every word adds specific information the model can render.

**The principle**: describe the photograph, not the fantasy of it.

---

## Visual fact taxonomy (use these instead)

### Materials
- Brushed aluminum, matte plastic, glossy ceramic, raw concrete, oxidized copper
- Cotton canvas, silk satin, suede, ribbed corduroy, linen weave
- Hand-thrown ceramic, blown glass, matte rubber, polished walnut
- Specify weave/grain/finish, not just material name

### Lighting (descriptive, not adjectival)
- "Single window light from camera-left, ambient fill, no overhead bounce"
- "Direct overhead afternoon sun, shadows pooling under everything"
- "Practical lights only — neon signs, car headlights, illuminated storefronts"
- "Diffuse overcast with no directional shadow, cool ambient temperature"
- "Golden hour sidelight, long shadows angled 60° across frame"

### Lens character (describe behavior, not specs)
- "Shallow depth of field, only the eyes in focus, soft falloff"
- "Wide angle compression, slight barrel distortion at edges"
- "Long lens compression, foreground and background flattened together"
- "Tilt-shift effect, only a thin focus band in the middle of frame"
- "Anamorphic distortion, slight horizontal lens flares"

### Composition (specific, not vague)
- "Subject centered, rule of thirds for secondary elements"
- "Dutch angle 15° clockwise, instability"
- "Frame within frame — subject visible through doorway"
- "Negative space at top 60%, subject anchored at bottom"
- "Diagonal leading lines from bottom-left to top-right"

### Time of day (use names, not just "morning/evening")
- Pre-dawn (cool ambient, no direct sun)
- Sunrise / golden hour AM (warm sidelight, long shadows)
- Mid-morning (clean light, neutral temperature)
- Midday (harsh overhead, short shadows)
- Late afternoon (warmer than morning, slightly softer)
- Sunset / golden hour PM
- Blue hour (post-sunset, before dark, cool ambient + warm practicals)
- Night (full dark + practicals)

### Atmosphere (evocative, not generic)
- "Slight haze in the air, distant detail loses contrast"
- "Light fog, visibility ~50 meters, condensation on surfaces"
- "Heavy snow flurries actively falling, accumulation on surfaces"
- "Heat shimmer rising from pavement, distant horizon distorted"
- "Smoke from a nearby fire visible drifting across frame"
- "Dust suspended in air catching light beams"

---

## Style anchors that actually work

Director references > generic "cinematic":

| Reference | What you get |
|---|---|
| "Wes Anderson symmetry, centered framing, pastel palette" | Bilateral composition, muted period colors |
| "Fincher precision, surgical camera, desaturated cool grade" | Cold blacks, deliberate blocking |
| "Villeneuve scale, slow zooms, vast architecture, brutalist" | Dwarf-sized humans against massive structures |
| "Refn neon hyper-stylized, slow dolly, synth pulse aesthetic" | Saturated neon, almost surreal lighting |
| "Cuarón long takes, immersive handheld, ambient lighting" | Realistic motion, available light |

Photographer references work the same way:

| Reference | What you get |
|---|---|
| "Cartier-Bresson decisive moment, B&W documentary" | Captured candid mid-action |
| "Annie Leibovitz portrait drama, high-key lighting" | Theatrical, painterly portraits |
| "Wolfgang Tillmans casual snapshot aesthetic" | Loose, intimate, unposed |
| "Saul Leiter color and reflection, NYC street" | Through-glass framing, color washes |

Film/format anchors (instead of camera specs):

- "ARRI Alexa Mini LF, anamorphic primes, 2.39:1"
- "35mm Kodak Portra 400 film, organic grain"
- "iPhone 14 Pro casual snapshot"
- "Polaroid SX-70 instant film, slight color shift"
- "1980s VHS handheld with chromatic aberration"
- "1960s Kodachrome travel slide"

---

## Genre tags (one per prompt)

Resist stacking. Pick ONE primary genre + 2 reinforcements.

- "K-pop music video, high production, stunning 4K" — and that's it
- "Sci-fi action game concept art aesthetic"
- "Hyper-realistic sci-fi film"
- "Monster Hunter meets Shadow of the Colossus cinematography"
- "Studio Ghibli watercolor backgrounds"
- "Donghua action animation, qi effects, wuxia choreography"

**Anti-stack rule**: ONE primary style + 2 reinforcements (lens, grade, era). Never mix 5 director references.

---

## Color: use hex codes when brand identity matters

Names are ambiguous. "Deep navy" varies from #001F3F to #1E3A5F. Hex codes are unambiguous.

```
✅ "Color palette locked to #1E3A5F (deep navy), #C9A96E (warm gold), 
    #F5F1E8 (cream)"

✅ "Brand colors: primary #FF6B35 (warm orange), 
    secondary #2E4053 (slate blue)"

❌ "Brand colors: deep navy and warm gold"
```

Models drift toward "deep navy" as #2C3E50 by default — your brand's #1E3A5F won't match.

---

## What ruins photoreal output

Common slop generators:

| Slop word | Why it fails | Replacement |
|---|---|---|
| "polished" | Implies retouching | "natural skin texture with visible pores" |
| "perfect" | Defaults to airbrushed | "natural" or "accurate" |
| "professional photography" | Generic | "documentary 35mm" or specific genre |
| "studio lighting" | Defaults to flat key | name the actual light setup |
| "epic mountain landscape" | Cliché output | specific place + specific light |
| "magical lighting" | Renders as cheesy glow | name the light source + atmosphere |

---

## What ruins design output (posters, infographics, UI)

| Slop word | Replacement |
|---|---|
| "modern" | "geometric sans serif, asymmetric grid, hex color X" |
| "clean" | "generous whitespace, single accent color, ~10pt body type" |
| "professional" | "balanced hierarchy, established typography pairing" |
| "elegant" | "thin serif body with display weight headlines" |
| "premium" | name a specific brand reference: "Aesop store aesthetic" |
| "luxury" | name materials: "matte black, gold foil details, embossed" |

---

## What ruins illustrated output

| Slop word | Replacement |
|---|---|
| "beautiful illustration" | name the medium + style |
| "highly detailed" | task-specific detail target ("every leaf visible" or "loose impressionist strokes") |
| "stunning artwork" | nothing — delete it |
| "trending on artstation" | name a specific aesthetic |

---

## The minimum viable prompt test

If your prompt has any of these without supporting visual facts, edit before submitting:

- [ ] "stunning"
- [ ] "incredible"
- [ ] "epic"
- [ ] "masterpiece"
- [ ] "hyper-realistic" alone
- [ ] "8K, ultra-detail" stack
- [ ] "professional"
- [ ] "elegant"
- [ ] "trending on artstation"
- [ ] "best quality"

Replace each with concrete visual facts.

---

## The reverse test

Read your prompt back. If you can't picture what the image will look like — even roughly — the prompt is too vague. Add:
- Time of day
- Light source
- Subject's specific posture/action
- Material textures
- Color palette (with hex if branded)
- Composition framing
- Use case (what is this for?)

If you CAN picture it, you're done. Submit.

---

## Negative phrasing is anti-slop too

Adjective stacking and negation are two faces of the same problem: both *fill the prompt with words the model can't render usefully*. Slop words ("stunning", "epic") add noise; negation words ("no watermark", "avoid plastic skin") embed the suppressed concept as a positive token (the pink elephant problem).

**The cleanest prompt names only what should appear in the frame.** No praise. No prohibition. Only the desired state in concrete visual facts.

| Slop pattern | Negation pattern | Both replaced by |
|---|---|---|
| "stunning natural skin" | "no waxy skin, no plastic" | "matte natural skin, visible pores, scattered freckles, fine surface imperfections" |
| "epic period costume" | "no modern uniforms, no helmets" | "1791 Saint-Domingue plantation aesthetic, hand-sewn linen, bare feet, machetes" |
| "perfect anatomy" | "no extra fingers, no deformation" | "anatomically natural hands, five fingers per hand, correct knuckle articulation" |
| "professional clean composition" | "no extra people, no clutter" | "single subject in frame, isolated against an even neutral grey background" |
| "premium edge-to-edge" | "no border, no margins" | "edge-to-edge composition, full-bleed image, content extends to all four edges" |

**Mechanism**: GPT Image 2's CLIP-style text encoder cannot represent negation as a geometric operation in joint embedding space. Attention treats every token as a candidate concept. "no plastic" → embeds "plastic". "avoid airbrush" → embeds "airbrush". Same failure mode as adjective stacks — different shape, same waste.

The fix is the same in both cases: **describe what's in the frame, not what isn't.** A clean, dense, positive prompt outperforms either a slop stack or a negation block.

Full architectural argument + replacement table for negation specifically: `references/negative-prompting-antipattern.md`.

### Updated minimum viable prompt test

Add these to the slop checklist:

- [ ] `avoid <noun>`
- [ ] `no <noun>` (used as negation, e.g. "no watermark")
- [ ] `not <adjective>` / `n't`
- [ ] `without <noun>`
- [ ] `don't / do not <verb>`
- [ ] `never <verb>`
- [ ] `exclude <noun>`
- [ ] `omit <noun>`
- [ ] `skip <noun>`
- [ ] `free of <noun>`

If any appear, flip to a positive descriptor of the desired alternative — or delete entirely if no positive alternative exists.
