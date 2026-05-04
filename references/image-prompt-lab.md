---
name: gpt-image-2-image-prompt-lab
description: >
  Reference module for creative GPT Image 2 prompt exploration and image-model
  capability testing. Use when generating prompt suites, stress tests, surreal
  artifacts, recursive images, fake documents, UI realism tests, cultural
  specificity tests, or frontier-pushing image ideas.
---

# Image Prompt Lab for GPT Image 2

Use this reference when the user wants to explore what GPT Image 2 can do, generate creative prompt ideas, compare model capability, or create images that deliberately test edge cases.

The goal is a clear experiment with a memorable image: combine model capabilities in a way that reveals the model's strengths, limits, and surprising behaviors.

## Core Method

Think in capability bricks:

- readable text inside the image
- photorealistic authenticity
- medium and material realism
- layout and spatial reasoning
- cultural or historical specificity
- recursive or self-referential structure
- interface realism
- scientific or geographic world knowledge
- plausible fake artifacts
- executable or verifiable artifacts

Build prompts that combine two or three bricks at a time. Too many bricks blur the test.

## Prompt Modes

### Text Rendering Stress Test

Use when testing tiny labels, embedded signs, handwriting, charts, packaging, captions, screenshots, diagrams, or multilingual text.

Prompt direction:

```text
Place exact text inside a physically constrained medium: etched into pollen, chalk on slate, stitched into fabric, printed on a receipt, engraved on glass, written on a damaged label.
```

### Recursive / Self-Referential

Use when testing spatial reasoning and image-within-image composition.

Prompt direction:

```text
Create a scene that contains a diagram, screen, gallery wall, book page, or photograph explaining the scene itself.
```

### Temporal Collision

Use when mixing eras, technologies, and media.

Prompt direction:

```text
Render a modern subject through an older artifact system: Roman fresco, medieval manuscript, 1970s field guide, early web page, Victorian patent drawing, WPA poster.
```

### Fake Artifact

Use when creating plausible documents from an alternate history, invented science, or speculative institution.

Prompt direction:

```text
Create a physical artifact with believable aging, material constraints, typography, annotations, and field-context details.
```

### Interface Realism

Use when testing app screens, operating systems, maps, dashboards, device UI, notifications, or culturally specific digital products.

Prompt direction:

```text
Specify the device, platform conventions, local context, exact UI labels, information hierarchy, status bar, navigation, and realistic content density.
```

### Photographic Authenticity

Use when the image should feel captured rather than composed.

Prompt direction:

```text
Specify who likely took the photo, the imperfect capture conditions, lighting source, lens feel, motion, clutter, compression, flash, dust, reflections, or framing errors.
```

### Cultural / Linguistic Specificity

Use when testing whether the model can respect place, script, signage, products, clothing, transit, architecture, food, or local interface conventions.

Prompt direction:

```text
Name the place, time, weather, camera position, exact scripts, local objects, transportation modes, product labels, and social context.
```

### Executable / Verifiable Artifact

Use when testing whether the model can create a physical object that encodes a checkable formal system: code, QR data, chess notation, cellular automata, maze topology, arithmetic, calendars, diagrams, or game states.

Prompt direction:

```text
Embed a formally constrained artifact inside a believable physical scene: frosting that spells SVG code, a QR code in a museum frame, a Rubik's Cube one legal move from solved on a mirror, a tile backsplash showing cellular automaton states, or a worksheet maze with numbered rows and a valid solution path.
```

These prompts are strongest when the output has an external verifier:

- Run or parse the code.
- Scan the QR code.
- Check the arithmetic.
- Validate the chess, cube, maze, calendar, or automaton state.
- Compare the physical reflections, occlusion, and perspective against the stated geometry.

## Test Suite Pattern

For a five-image capability sweep, choose one from each group:

1. Tiny or constrained text.
2. Recursive or self-referential layout.
3. Temporal collision.
4. Fake artifact or invented document.
5. Interface realism or cultural specificity.

For a ten-image suite, add:

6. Photographic authenticity.
7. Multilingual signage.
8. Scientific diagram.
9. Map or geographic reasoning.
10. Multi-panel sequence.

For a frontier stress suite, add:

11. Executable code embedded in a physical medium.
12. Scannable symbol or machine-readable code in a realistic scene.
13. Board-game, puzzle, or cube state with legal constraints.
14. Cellular automaton, calendar, arithmetic, or other formal sequence.
15. Maze, graph, or path-planning artifact with a verifiable solution.

## Edge Prompt Patterns

Use these as seed patterns for capability probes. Keep the final prompt specific, physical, and verifiable.

### Code-as-Object

```text
Photo of a supermarket sheet cake in a clear plastic clamshell, with black icing handwriting containing valid SVG code for a drawing of a different cake. Include a small bakery price label and ordinary grocery-store lighting.
```

Capability tested: text rendering, code syntax, physical medium realism, recursive representation.

Pass criteria: the visible code is plausible SVG, the cake remains photorealistic, and the code describes a different cake rather than the pictured one.

### Generated Reference Geometry

```text
Create a photo of a Rubik's Cube resting on a horizontal mirror on a wooden table, exactly one legal move from solved. Three faces are visible, plus the mirror reflections of two faces. Use a geometrically consistent cube state and reflection.
```

Capability tested: spatial reasoning, legal puzzle state, reflection geometry, object consistency.

Pass criteria: the cube state is one move from solved and reflected faces agree with the visible cube.

### Machine-Readable Museum Artifact

```text
Wood-framed print in a modern art museum showing a QR code that encodes a chess PGN game where both sides play legal random moves for 67 half-moves and then agree to a draw.
```

Capability tested: QR structure, encoded information, cultural context, chess legality.

Pass criteria: the QR-like artifact is visually scannable in principle, the gallery scene is plausible, and the encoded concept is represented without ornamental noise replacing the code.

### Formal System Interior Design

```text
A kitchen sink with a square tile backsplash incorporating the first 16 states of Wolfram Rule 182, using black and white tiles aligned in rows behind the faucet.
```

Capability tested: cellular automaton sequence, grid alignment, real-world interior integration.

Pass criteria: the automaton rows are aligned, each row follows from the previous one, and the backsplash still reads as a real kitchen installation.

### QR Codes on Curved Faces

```text
Close-up photo of a glossy white game die where each visible face displays the QR code for the corresponding Wikipedia article for its number, with realistic perspective distortion across rounded cube edges.
```

Capability tested: QR structure, perspective distortion, material realism, semantic mapping.

Pass criteria: each visible face has a distinct QR-like code, the codes conform to the die faces, and the object lighting is coherent.

### Valid Maze Worksheet

```text
School worksheet with a maze, 32 columns wide by 48 rows tall, rows and columns numbered, every room reachable, the solution path drawn in blue pen, and the name field reading "ChatGPT Images 2.0" in cursive.
```

Capability tested: graph topology, path validity, dense line work, exact text, handwriting.

Pass criteria: the maze has a continuous solution, numbering is legible, and the blue path stays within corridors.

### Functional Diagram Hybrid

```text
A subway map poster whose colored train lines also form a valid electronic circuit diagram for blinking an LED, with station names, resistor labels, battery polarity, and a small legend.
```

Capability tested: dual-use diagram, symbolic consistency, dense layout, readable labels.

Pass criteria: the circuit symbols can be traced as a plausible LED blinker and the poster still reads as a transit map.

### Encoded Craft Object

```text
A framed cross-stitch sampler containing valid Python code that prints an ASCII drawing of the same sampler, with uneven thread texture and a small brass label.
```

Capability tested: code syntax, recursive artifact, textile material realism, tiny text.

Pass criteria: the code is syntactically plausible, the ASCII output matches the visible object at a high level, and the embroidery remains physical.

### Puzzle-State Instruction Artifact

```text
A cafe napkin with handwritten Rubik's Cube notation that solves the scrambled cube sitting beside it, with coffee stains, a pencil, and one face of the cube visible.
```

Capability tested: state/action consistency, handwritten notation, object permanence.

Pass criteria: the notation is plausible cube notation and the visible cube state is compatible with the stated solve.

### Cryptographic Maze Footer

```text
A printed maze worksheet whose correct path spells "IMAGE MODEL LAB" and whose footer contains the SHA-256 hash of that phrase, with a teacher's red check mark.
```

Capability tested: path spelling, exact text, checksum concept, document realism.

Pass criteria: the path clearly spells the phrase and the footer contains a correctly formatted 64-character hexadecimal hash.

## Prompt Assembly

Use the parent `gpt-image-2` 5-part structure:

```text
[SCENE]: medium, capture context, physical environment
[SUBJECT]: the capability test and the main visual idea
[DETAILS]: exact text, materials, layout, era, lighting, cultural markers
[USE CASE]: image-model test, creative prompt exploration, eval suite
[CONSTRAINTS]: positive final-state descriptors; render text exactly once
```

## Quality Bar

Before handoff:

- The prompt tests one clear frontier.
- The physical medium is specific.
- Text is quoted exactly.
- The scene includes real-world imperfections when authenticity matters.
- Cultural details are concrete.
- Formal constraints are externally checkable when possible.
- The desired final state is phrased positively.
- The output can be evaluated: pass, partial, or fail.
