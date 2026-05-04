---
name: gpt-image-2-editorial-infographic-ability
description: >
  Draft subskill/ability for GPT Image 2 prompt engineering that creates premium
  natural-history, science-magazine, atlas, anatomy, exploration, and technical
  infographic spreads on any subject. Use when a user asks for National
  Geographic-like editorial infographics, museum-quality educational plates,
  richly labeled explanatory diagrams, magazine spreads, maps, timelines,
  cutaways, behavior sequences, or dense text-and-image explainers with GPT
  Image 2.
---

# Editorial Infographic Ability for GPT Image 2

Use this ability inside `gpt-image-2` when the user wants a premium editorial infographic: a dense, readable, authored explanatory plate that combines one dominant visual story with labels, maps, diagrams, scale cues, and short captions.

Translate publication-inspired requests into a broader visual grammar: natural-history editorial illustration, science-magazine cartography, museum wall graphics, atlas plates, technical cutaways, anatomical explainers, field-guide diagrams, and documentary data visualization. Request a clean, original, unbranded educational plate with its own title block and layout system.

## Core Rule

Build the image as an **editorial system**, not as a generic infographic.

Every output should have:

- One dominant explanatory visual that carries the story.
- A clear editorial title and short deck.
- 3-8 labeled callouts with thin leader lines.
- 1-4 supporting insets, such as a locator map, cross-section, timeline, legend, scale bar, comparison, or process sequence.
- Short labels, not long body copy.
- Restrained, purposeful color coding.
- Hand-authored composition with negative space and hierarchy.

## When to Use

Use this ability for requests like:

- "Make a National Geographic-style infographic about coral bleaching."
- "Create an atlas spread explaining ancient Babylon."
- "Make a museum-quality diagram of how fusion power works."
- "Create a rich science magazine infographic about whale migration."
- "Use these reference images to make a similar editorial explainer."
- "Turn this topic into a dense labeled educational poster."
- "Make a cutaway, map, timeline, or anatomy-style magazine spread."

## Intake

Collect or infer the following before writing the final GPT Image 2 prompt:

```text
SUBJECT:
The topic, organism, place, system, object, event, or process.

CORE STORY:
One sentence explaining what the infographic teaches.

INFOGRAPHIC MODE:
Choose one: reconstructed atlas scene, anatomy cutaway, object evolution timeline,
dark expedition cutaway, behavior sequence, technical machine cutaway, energy/system
flow, geologic/evolutionary timeline, comparison plate, data map.

MUST SHOW:
3-6 concrete visual elements that must appear.

TEXT TO RENDER:
Exact title, deck, labels, legend entries, and any data points.

STYLE REFERENCES:
Optional image references, labeled by role.
```

If facts are unknown and accuracy matters, research or ask the user before generating. If the user is exploring visual direction only, use plausible placeholder labels and clearly mark them as placeholders before handoff.

## Layout Archetypes

Choose one primary archetype. Add only supporting elements that improve explanation.

### 1. Reconstructed Atlas Scene

Use for ancient cities, habitats, battlefields, ecosystems, expeditions, infrastructure, or historical places.

Composition:

- Large oblique aerial reconstruction or landscape scene.
- Labels anchored to landmarks.
- Small regional locator map.
- Optional inset reconstruction of a key building, route, object, or artifact.
- Pale paper, watercolor terrain, fine cartographic lines.

Prompt cues:

```text
oblique aerial reconstruction, pale archival paper, watercolor terrain,
fine cartographic labels, coastline and road geometry, small locator map,
thin black leader lines, muted earth palette, serif title
```

### 2. Transparent Anatomy or Biological System

Use for medicine, animal anatomy, neuroscience, plant biology, disease, physiology, or body systems.

Composition:

- Large semi-transparent organism or body silhouette.
- Highlighted organs, pathways, tissues, or structures.
- Boxed callouts with exact short labels.
- Small charts or inset diagrams explaining function, risk, timing, or stages.

Prompt cues:

```text
translucent anatomical illustration, layered organs and vessels, softly glowing
system highlights, precise medical labels, boxed callouts, compact side chart,
muted background, high readability
```

### 3. Object Evolution Timeline

Use for tools, vehicles, weapons, instruments, clothing, architecture, technology, fossils, or design history.

Composition:

- Objects arranged by time from left to right or across a measured vertical scale.
- Each object rendered in realistic illustration with a short caption.
- A map or origin zone if geography matters.
- Scale marks and small material-detail insets.

Prompt cues:

```text
artifact lineup, chronological labels, measured scale ruler, realistic material
texture, small origin map, pale museum display background, concise captions,
elegant serif title
```

### 4. Dark Expedition Cutaway

Use for caves, oceans, deep space, geology, archaeology, mines, shipwrecks, subsurface networks, or hidden systems.

Composition:

- Black or near-black field.
- Luminous cross-section, scan, terrain slice, tunnel, trench, or volume.
- Thin white labels, cyan survey lines, ochre/stone textures, scale bars.
- Locator maps and data panels kept small.

Prompt cues:

```text
black expedition-map background, luminous cross-section, ochre terrain texture,
cyan survey line, white technical labels, thin leader lines, scale bars,
small locator map, documentary field-science mood
```

### 5. Behavior Sequence

Use for animal behavior, weather systems, ecological interactions, sports motion, human workflow, or any process that unfolds over time.

Composition:

- Wide cinematic scene divided subtly into numbered phases.
- Arrows show movement, force, timing, or causality.
- Subject repeats naturally across the scene as the action progresses.
- Bottom strip may show alternate techniques or variants.

Prompt cues:

```text
wide natural-history behavior sequence, numbered phases, subtle arrows,
realistic subject movement, environmental depth, thin leader lines, small
variant panels along the bottom, documentary illustration
```

### 6. Technical Machine Cutaway

Use for spacecraft, aircraft, engines, robots, instruments, labs, factories, tools, architecture, or product explainers.

Composition:

- Large isometric or oblique cutaway of the object.
- Interior modules visible and labeled.
- Small inset callouts for instruments, mechanisms, or experiments.
- Crisp industrial rendering with clean technical labels.

Prompt cues:

```text
isometric technical cutaway, exposed interior modules, precise component labels,
small equipment insets, clean industrial rendering, pale gray background,
thin black leader lines, restrained blue accent
```

### 7. Energy or System Flow

Use for power, climate, logistics, metabolism, supply chains, ecology, economics, computation, or any input-to-output system.

Composition:

- Sources on the left, transformations in the center, outputs on the right.
- Thick directional arrows or pipes for main flows.
- Small illustrated modules instead of generic icons.
- Color-coded paths with a simple legend.

Prompt cues:

```text
system-flow infographic, illustrated source modules, transformation machinery,
output nodes, thick directional arrows, color-coded pathways, clean labels,
white editorial background, restrained retro technical palette
```

### 8. Evolutionary or Geologic Branch Diagram

Use for dinosaurs, species lineages, geological periods, taxonomy, language evolution, technology families, or branching histories.

Composition:

- Branching paths or layered time blocks.
- Representative organisms, objects, or fossils placed along branches.
- A globe, map, fossil, or environmental inset anchors the context.
- Legend explains color-coded groups.

Prompt cues:

```text
branching time diagram, layered geological blocks, representative species
illustrations, fossil insets, color-coded lineage key, clean white background,
bold labels, precise timeline markers
```

## Prompt Assembly Workflow

1. Define the subject in one precise sentence.
2. Choose the layout archetype that best explains the subject.
3. Identify the hero visual and make it 60-75% of the composition.
4. Convert facts into short visible labels.
5. Add only the supporting insets the reader needs.
6. Write the prompt using the GPT Image 2 order: scene, subject, details, use case, constraints.
7. Quote every literal text element.
8. Add anti-duplication and brand-safety constraints.
9. Use the most careful text-rendering setting available for final dense infographics.

## Master Prompt Template

```text
[SCENE]:
A large-format editorial science infographic spread about "{SUBJECT}".
It has the visual language of a premium natural-history, atlas, museum, or science-magazine explanatory plate with an original unbranded title block, original layout, and clean educational publishing finish.
Canvas: {WIDTH}x{HEIGHT}, {LANDSCAPE_OR_PORTRAIT}.
Background: {BACKGROUND_STYLE}.

[SUBJECT]:
Core story: {CORE_STORY}
Primary infographic mode: {ARCHETYPE}.
Hero visual: {HERO_VISUAL}. The hero visual occupies about {HERO_PERCENT}% of the page and explains the subject visually.

[DETAILS]:
Include exact title text: "{TITLE}"
Include exact short deck text: "{DEK}"

Show these required visual elements:
1. {MUST_SHOW_1}
2. {MUST_SHOW_2}
3. {MUST_SHOW_3}
4. {MUST_SHOW_4}

Include these exact labels, rendered verbatim:
- "{LABEL_1}"
- "{LABEL_2}"
- "{LABEL_3}"
- "{LABEL_4}"
- "{LABEL_5}"

Add {CALLOUT_COUNT} thin leader-line callouts, {INSET_COUNT} supporting inset diagrams, a small legend or key, and a scale cue if relevant.
Use short labels, small caps section headers, compact sans-serif captions, and an elegant serif headline.
Use precise arrows, dotted guides, measurement ticks, map markers, sectional cuts, translucent overlays, and restrained color coding.

Style direction:
{STYLE_DIRECTION}

[USE CASE]:
A polished educational infographic suitable for a museum wall, premium science magazine spread, classroom poster, or editorial explainer.

[CONSTRAINTS]:
Original unbranded educational plate. Clean title block. Publication-independent layout.
Render all text verbatim, exactly once.
Keep all labels readable. Use short captions and compact callouts.
Use bespoke scientific illustration, map marks, diagrams, and explanatory overlays.
The result should feel authored, researched, and explanatory.
```

## Reference Image Prompt Pattern

When using the user's reference images, label each image by role. Use them for composition, visual language, and hierarchy while building original artwork and an original layout.

```text
Image 1: editorial atlas reconstruction reference for composition, label density, and paper texture.
Image 2: anatomical overlay reference for translucent layering and boxed callouts.
Image 3: object timeline reference for artifact lineup, scale marks, and caption hierarchy.
Image 4: dark expedition cutaway reference for black background, scan lines, and technical labels.
Image 5: behavior sequence reference for numbered phases, environmental depth, and arrows.

Instruction:
Create a new infographic about "{SUBJECT}" using the reference set only as broad editorial design inspiration.
Preserve the general qualities: layered explanation, precise labels, disciplined negative space, naturalistic illustration, and supporting inset diagrams.
Use original title text, original artwork, original layout, and clean unbranded educational publishing.
```

## Text Rendering Rules

For GPT Image 2, all text must be explicit and quoted:

```text
Title: "THE HIDDEN LIFE OF KELP FORESTS"
Deck: "Cold-water forests shelter thousands of species while slowing waves and storing carbon."
Labels: "Canopy", "Holdfast", "Juvenile fish", "Carbon storage", "Wave energy"
```

Keep labels short. Prefer 1-5 words per label. Use sidebars for longer explanatory copy; reserve dense paragraphs for poster requests that explicitly need substantial body text.

## Style Presets

Use one preset or combine two carefully.

### Archival Atlas

```text
pale archival paper, watercolor terrain, muted ochre, blue-gray water,
fine cartographic lines, serif headline, compact black labels, small locator map,
thin leader lines, hand-rendered reconstruction
```

### Medical Transparency

```text
soft gray or saturated single-color background, translucent anatomy,
organs and pathways in violet, coral, cyan, or amber, boxed callouts,
compact side chart, clean medical labels, subtle glow
```

### Museum Artifact Timeline

```text
pale exhibition background, artifact lineup, realistic wood, metal, bone, fabric,
vertical scale marks, chronological captions, small material insets,
elegant editorial typography
```

### Dark Field Expedition

```text
deep black background, illuminated terrain section, ochre rock, cyan survey paths,
white labels, technical scale bars, small maps, documentary exploration tone
```

### Underwater Natural History

```text
blue water gradient, realistic animals, surface and depth layers, numbered behavior
steps, translucent arrows, distant landscape or seafloor, crisp white labels
```

### Retro Technical Plate

```text
white or pale gray background, hand-painted machinery, red and blue flow lines,
bold arrows, compact uppercase labels, clean mid-century technical illustration
```

### Evolutionary Branch Plate

```text
white background, layered earth-toned blocks, branching ribbons, fossil fragments,
colored lineage key, organism silhouettes and skeletal overlays, bold timeline labels
```

## Generation Notes

Use landscape or portrait dimensions that fit the requested artifact. For dense infographic text, prefer the most careful text-rendering setting available and reduce label count before asking the model to fit tiny paragraphs. For reference-driven work, label up to 16 references by index and role.

## Anti-Slop Checklist

Before generation, verify:

- The prompt has `[SCENE]`, `[SUBJECT]`, `[DETAILS]`, `[USE CASE]`, and `[CONSTRAINTS]`.
- Every literal text element is quoted.
- The hero visual is named explicitly.
- The layout archetype is named explicitly.
- Labels are short enough to render.
- The prompt describes an original unbranded educational plate with a clean title block and publication-independent layout.
- If references are used, they are labeled by index and role.
- The model is asked for explanatory structure, not just "beautiful infographic."
- Dense text is treated as a final careful render, not a quick layout draft.

## Example: Kelp Forests

```text
[SCENE]:
A large-format editorial science infographic spread about "Kelp Forests".
It has the visual language of a premium natural-history, atlas, museum, or science-magazine explanatory plate with an original unbranded title block, original layout, and clean educational publishing finish.
Canvas: 2560x1440, landscape.
Background: blue-green underwater depth with a pale light surface layer.

[SUBJECT]:
Core story: Kelp forests form layered underwater habitats that protect coastlines, shelter species, and store carbon.
Primary infographic mode: underwater natural-history behavior/system plate.
Hero visual: a wide underwater cutaway of a kelp forest from holdfast to canopy, with fish, sea otters, urchins, and wave motion. The hero visual occupies about 70% of the page and explains the subject visually.

[DETAILS]:
Include exact title text: "THE HIDDEN FOREST"
Include exact short deck text: "Kelp beds turn cold coastal water into a vertical habitat, a nursery, and a living breakwater."

Required visuals: surface canopy, stipes, holdfasts, fish nursery, urchin front, wave-energy arrows.
Exact labels: "Canopy", "Stipe", "Holdfast", "Nursery zone", "Urchin front", "Carbon storage", "Wave energy"

Add 6 thin leader-line callouts, 3 supporting inset diagrams, a small legend or key, and a scale cue.
Use short labels, small caps section headers, compact sans-serif captions, and an elegant serif headline.
Use precise arrows, dotted guides, measurement ticks, translucent overlays, and restrained color coding.

Style direction:
blue water gradient, realistic marine life, surface and depth layers, translucent arrows, small inset food web, crisp white labels, documentary natural-history illustration.

[USE CASE]:
A polished educational infographic suitable for a museum wall, premium science magazine spread, classroom poster, or editorial explainer.

[CONSTRAINTS]:
Original unbranded educational plate. Clean title block. Publication-independent layout.
Render all text verbatim, exactly once.
Keep all labels readable. Use short captions and compact callouts.
Use bespoke scientific illustration, map marks, diagrams, and explanatory overlays.
The result should feel authored, researched, and explanatory.
```

## Example Starters

Use these as compact starting packets before expanding into the master template:

```text
Ancient city:
SUBJECT: "Ancient Tenochtitlan"
ARCHETYPE: reconstructed atlas scene
TITLE: "CITY ON THE LAKE"
DEK: "Causeways, canals, and floating gardens linked an island capital to the valley around it."
HERO: oblique aerial reconstruction of the island city in Lake Texcoco
LABELS: "Temple precinct", "Causeway", "Canal", "Market district", "Chinampas", "Lake Texcoco"
STYLE: pale archival paper, watercolor terrain, blue-gray lake water, fine cartographic labels

Machine:
SUBJECT: "A lunar habitat power system"
ARCHETYPE: technical machine cutaway plus energy/system flow
TITLE: "POWERING THE OUTPOST"
DEK: "Solar arrays, batteries, radiators, and backup reactors keep a moon base alive through the lunar night."
HERO: isometric cutaway of a compact lunar habitat connected to solar fields and buried storage
LABELS: "Solar array", "Battery vault", "Radiator loop", "Backup reactor", "Habitat module"
STYLE: pale gray technical plate, restrained blue accent, precise component labels
```
