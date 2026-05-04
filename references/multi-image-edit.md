# GPT Image 2 — Multi-Image & Edit Patterns

GPT Image 2 can reason across up to **16 reference images** in one edit/composite request. Treat them as a labeled set, not a stack of style transfers.

---

## The label-each-input pattern

```
Image 1: base scene (preserve identity, geometry, lighting)
Image 2: jacket reference (use this clothing item)
Image 3: boots reference (use this footwear)
Image 4: location reference (place in this environment)
Image 5: lighting reference (apply this lighting style)

Instruction: Dress the person from Image 1 in the jacket from Image 2 
and boots from Image 3, then place them in the environment from Image 4 
with the lighting style of Image 5.

PRESERVE from Image 1: face, body shape, pose, expression.
CHANGE: garments, environment, lighting.
CONSTRAINTS: realistic shadow placement, no extra accessories, no logo drift.
```

---

## CHANGE vs PRESERVE: the universal edit format

```
Image 1: source image.

CHANGE:
- {specific element 1}
- {specific element 2}

PRESERVE:
- Subject identity (face, body, hair, expression)
- Camera angle and framing
- Background and layout
- All text in the image
- Lighting direction and quality
- Color grade and atmosphere

CONSTRAINTS:
- No new objects added
- No identity drift
- No watermark
- {Use-case-specific constraint}
```

**Drift-prevention discipline**: Repeat the **full preserve list every iteration**. The model treats anything not explicitly preserved as fair game. Errors compound across multi-step edits.

---

## Edit recipe library

### Style transfer (apply Image 2's style to Image 1's content)

```
Image 1: subject (preserve content)
Image 2: style reference (apply visual treatment)

Instruction: Apply the visual style of Image 2 to the content of Image 1.

KEEP from Image 1: subject identity, composition, framing, all key elements visible, scene logic.
APPLY from Image 2: color palette, brushwork character, texture quality, 
                    lighting mood, overall medium feel (e.g., oil paint vs photograph).

CONSTRAINTS: no new objects, no text added, no background substitution.
Subject from Image 1 must remain recognizable.
```

### Virtual try-on (clothing swap)

```
Image 1: base scene with person (lock identity)
Image 2: garment reference (apply this item)

Instruction: Dress the person from Image 1 with the {garment type} from Image 2.

PRESERVE from Image 1: face, skin tone, body shape, hands, hair, expression, pose, 
                       background, camera angle, framing, lighting direction.
CHANGE: replace only the {existing garment} with the {garment from Image 2}.
QUALITY: render with realistic fit — natural folds, drape, occlusion, contact shadows.

CONSTRAINTS: no jewelry. no bags. no text added. no new accessories.
Match lighting consistency so new garment looks naturally worn, not pasted.
```

### Sketch-to-render

```
Image 1: rough sketch / line drawing.

Instruction: Render Image 1 as a {photorealistic / 3D / watercolor} finished piece.

PRESERVE: layout, perspective, all line positions and proportions, composition.
ADD: realistic materials matching object types in sketch
     ({wood / metal / fabric / glass} as identifiable from drawing),
     plausible lighting consistent across all surfaces,
     environmental detail filling negative space without changing layout.

CONSTRAINTS: no new elements. no text. preserve every shape from the sketch.
Render quality matching {target medium}.
```

### Product mockup (extract + clean)

```
Image 1: product photo (possibly cluttered, off-angle).

Instruction: Extract the product from Image 1 and place it on a clean studio backdrop.

PRESERVE: product geometry exactly. Label legibility exact. All text on packaging verbatim.
Surface texture, color, scale, and proportion.

CHANGE: 
- Background → clean seamless studio backdrop (color: {color})
- Lighting → soft top-down with subtle bounce fill
- Add light contact shadow only, no dramatic drop shadow

CONSTRAINTS: opaque background (for clean compositing later).
No reflection on backdrop. No artistic lighting. No watermark.
Output: 50mm macro feel, 3/4 angle if product is suited.
```

### Lighting / weather change

```
Image 1: source image.

Instruction: Change Image 1 from {current lighting} to {target lighting}.

Target options:
- "golden hour with long warm shadows"
- "blue hour overcast, soft cool ambient"
- "midnight with practical streetlights and rain reflections"
- "fresh snow on ground, cold cyan ambient, breath visible"
- "dense fog, low visibility, diffuse single light source"
- "harsh midday sun with strong shadows"

PRESERVE: subject identity, geometry, object placement, camera angle, framing,
          all text, all UI overlays, color of subject's clothing/skin.

CHANGE: only environmental lighting — direction, quality, temperature, atmosphere.
ADD: appropriate atmospheric effects (wet ground / mist / falling snow / lens flares).

CONSTRAINTS: no new objects. no identity drift. no layout shift.
```

### Object removal

```
Image 1: source image.

Instruction: Remove only the {specific object} from Image 1.

PRESERVE: background, lighting direction and quality, other objects, composition,
          camera angle, color grading, all text in the image.

FILL: reconstruct the area behind {removed object} naturally,
      matching surrounding texture, lighting depth.

CONSTRAINTS: no new objects added. no artifacts at the seam.
No detectable trace of the removal.
```

### Insert person into scene

```
Image 1: scene/environment (preserve)
Image 2: person to insert

Instruction: Insert the person from Image 2 into the scene from Image 1.

PRESERVE from Image 1: scene composition, lighting direction, camera angle,
                       all existing elements, color grading.
PRESERVE from Image 2: face identity (high fidelity), body shape, hairstyle,
                      clothing, expression.

PLACE: at {specific location in scene}, {pose: standing / sitting / walking}.
APPLY: scene's lighting to the person — match shadow direction, color cast,
       depth-of-field consistency.

CONSTRAINTS: no person duplication. natural integration with environmental shadows.
Use the most careful generation setting available for identity-sensitive edits.
```

### Multi-image compositing (objects)

```
Image 1: bird (extract subject)
Image 2: elephant (target placement)

Instruction: Place the bird from Image 1 on the back of the elephant in Image 2.

PRESERVE from Image 1: bird's species, plumage color, posture.
PRESERVE from Image 2: elephant pose, environment, lighting, all original elements.

PLACE: bird perched naturally on the elephant's back, scale-appropriate (~5% of elephant size).
APPLY: scene's lighting to the bird — same direction, same quality.

CONSTRAINTS: no other birds. no environment shift. natural shadow on elephant from bird.
```

### Interior design swap (single object replacement)

```
Image 1: room with furniture.

Instruction: Replace only the {existing item, e.g., couch} with a {new item, e.g., mid-century leather sofa}.

PRESERVE: camera angle, room lighting, floor shadows, all surrounding objects,
          wall art, rug, ceiling, all text/numbers visible.

CHANGE: only the specified item — match lighting (direction, quality, color cast)
        so the new piece looks naturally placed.

CONSTRAINTS: no other furniture moved or replaced. realistic contact shadows.
no logo additions. no styling additions (no new pillows, throws, etc.).
```

---

## Mask-based edits (`mask_image_url`)

When you want surgical control over the editable region:

- White (255,255,255) = editable
- Black (0,0,0) = preserve

The mask must match the input image dimensions exactly. Pre-resize if needed.

```python
# Pseudo-flow
input_image = "scene.png"  # 1024×768
mask = "scene_mask.png"    # MUST be 1024×768

# In the prompt, focus reasoning on the masked region only:
prompt = """
Edit the masked region of Image 1 to show {specific change}.
Preserve all unmasked content exactly.
"""
```

This is the most reliable way to get text added to a clean region of an existing image — combine the mask with anti-duplication and quote the exact text.

---

## Iteration discipline

For multi-step edits across several rounds:

```
Round 1: original → change A
  PROMPT includes: full preserve list, change A description

Round 2: round-1 output → change B
  PROMPT includes: full preserve list (same as before), change A baseline preserved,
                   change B description, "no regression of round 1 changes"

Round 3: round-2 output → change C
  PROMPT includes: full preserve list, A baseline, B baseline, change C, "no regression"
```

Without explicit "no regression of prior changes," the model often reverts earlier edits when applying new ones.

---

## Anti-patterns

| Anti-pattern | Fix |
|---|---|
| Pass 16 images without labels | Use `Image 1: ... Image 2: ...` format always |
| Vague preserve list ("keep it the same") | Spell out each invariant explicitly |
| Long preserve list once, then drop on iteration 2 | Repeat full list every iteration |
| Combining 16 refs and 8 changes in one prompt | Break into 2-3 sequential edits, each focused |
| Using mask without matching dimensions | Pre-resize mask to match input exactly |
| Implicit reference ("the cat") when 3 cats in different images | Always say "the cat from Image 2" |
| Treating multi-image as style transfer | Edit reasoning is compositional, not stylistic |

---

## Batch and iteration note

For brainstorming and exploration, start with fewer variants and inspect a contact sheet. For final hero edits, use the most careful generation setting available with a full preserve list and clear `Image N` labels.
