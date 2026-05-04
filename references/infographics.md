---
name: gpt-image-2-infographics
description: >
  Reference module for GPT Image 2 infographic and information-design prompt
  construction. Use when creating infographics, diagrams, data visualizations,
  explainers, scientific plates, cutaways, maps, timelines, cross-sections,
  educational posters, or information-dense editorial graphics.
---

# Infographics for GPT Image 2

Use this as the **parent reference** for infographic work. It chooses the information-design tradition first, then routes to the right child reference or prompt pattern.

Keep the base `SKILL.md` lean. Load this file when the user asks for an infographic, explainer, data visualization, diagram, scientific illustration, chart, cutaway, cross-section, data portrait, map, or information-dense educational image.

## Routing

Choose the design route by what the image needs to teach:

| Need | Route |
|---|---|
| Rich natural-history, science-magazine, museum, atlas, anatomy, cave, behavior, cutaway, system-flow, or field-explainer plate | Use `references/editorial-infographic-ability.md` |
| Social, demographic, political, historical, comparative, institutional, quantitative, or style-specific information design | Use the design schools in this file |
| Creative capability test, prompt frontier exploration, surreal artifact, recursive image, fake document, UI realism, or image-model evaluation suite | Use `references/image-prompt-lab.md` |

## Intake

Before writing the prompt, decide:

```text
SUBJECT:
STORY: what the viewer should learn
DATA OR FACTS: exact labels, quantities, dates, places, categories
AUDIENCE: museum, classroom, magazine, social, academic, institutional
DESIGN SCHOOL: one primary school from the list below
TEXT: exact title, labels, legend entries, and short captions
```

For dense text, use the most careful text-rendering setting available. Quote every literal text element. Keep labels short and move long explanations into a small number of sidebars.

## Design Schools

### Du Bois Data Portraits

Use for social, demographic, political, climate justice, inequality, labor, migration, civic, or historical data with an argument.

Visual DNA: cream paper, bold flat red/black/green/gold fields, spirals, nested areas, proportional blocks, hand-lettered integrated labels, modernist urgency.

Prompt cue:

```text
A hand-painted data portrait in the tradition of W.E.B. Du Bois's 1900 Paris Exposition charts. {DATA STORY}. Bold flat color fields in {COLORS}. {CHART FORM}. Hand-lettered title and labels integrated into the composition. Cream paper background. Geometric, modernist, politically urgent.
```

### Scientific Illustration

Use for organisms, anatomy, life cycles, neural structures, botanical systems, microbial forms, parasites, cells, fossils, or natural morphology.

Choose the sub-style:

- Haeckel: symmetrical organism grids, jewel tones, lithographic linework.
- Merian: botanical and insect life cycles in ecological context.
- Cajal: black ink branching structures on aged paper.

Prompt cue:

```text
A {Haeckel/Merian/Cajal}-style scientific illustration of {SUBJECT}. Precise linework, scientifically attentive structure, {PALETTE}, {GRID/LIFE CYCLE/BRANCHING} composition, cream or aged paper.
```

### Isotype

Use for accessible quantities, public education, comparisons, repeated units, demographics, resource counts, migration counts, or plain-language explanations.

Visual DNA: simplified pictograms, strict grid, flat colors, one symbol equals one quantity, sans-serif labels.

Prompt cue:

```text
An Isotype-style infographic in the tradition of Otto Neurath and Gerd Arntz. {SUBJECT}. Rows of simplified pictograms, each representing {QUANTITY}. Bold flat colors. Strict grid layout. Sans-serif labels. White background.
```

### Swiss International Style

Use for institutional process graphics, clean comparisons, precise diagrams, objective explainers, status dashboards rendered as posters, or educational charts that need restraint.

Visual DNA: strict modular grid, Helvetica-like typography, asymmetric layout, maximum whitespace, black with one accent color, hierarchy by type scale and weight.

Prompt cue:

```text
An infographic in Swiss International Typographic Style. {SUBJECT}. Strict modular grid, Helvetica-like typography, asymmetric composition, maximum whitespace, black text with {ACCENT COLOR}, process panels, clear type hierarchy.
```

### Tufte Analytical

Use for dense quantitative data, small multiples, timelines, sparklines, academic comparisons, measurements over time, and analytical charts where every mark should carry information.

Visual DNA: high data-ink ratio, small multiples, sparklines, minimal color, elegant serif labels, quiet confidence.

Prompt cue:

```text
A data visualization following Edward Tufte's principles. {DATA}. Every mark encodes data. Small multiples, sparklines, minimal color used only for data series, elegant serif typography, dense but readable academic quality.
```

### Editorial Explanation

Use for mass-audience magazine explainers, friendly science, playful mechanics, consumer behavior, sport, food, culture, and explainers where metaphor makes the concept memorable.

Visual DNA: data embedded in illustration, playful editorial drawing, clear labels, memorable metaphor, magazine print finish.

Prompt cue:

```text
An editorial explanation graphic in the tradition of Nigel Holmes. {SUBJECT}. The data is visualized through illustration: {VISUAL METAPHOR}. Playful, accessible, magazine print quality, clear labels, warm palette.
```

### Data Humanism

Use for personal data, diaries, emotion, lived experience, messy social phenomena, small human samples, or subjective measurement.

Choose the sub-style:

- Chalabi: felt-tip marker, wobbly lines, approachable sketch.
- Lupi: intricate hand-drawn symbology, postcard, legend as diary.

Prompt cue:

```text
A hand-drawn data visualization in the tradition of {Mona Chalabi/Giorgia Lupi}. {SUBJECT}. Felt-tip marker or colored pencil on paper, human-scale labels, intimate legend, warm approachable imperfection.
```

### McCandless Comparison

Use for relationships between facts, comparison matrices, bubble charts, clean shareable explainers, rankings, overlaps, and broad audience synthesis.

Visual DNA: clean colorful modern composition, white background, sans-serif type, bubbles, matrices, Venns, flows.

Prompt cue:

```text
An Information is Beautiful-style infographic. {SUBJECT}. {BUBBLE CHART/FLOW DIAGRAM/MATRIX/VENN}. Clean colorful modern layout, white background, sans-serif typography, clear hierarchy, designed for clarity and sharing.
```

### Vintage Statistical

Use for historical narratives, campaigns, flows through geography, mortality, routes, trade, expeditions, and time-geography stories.

Choose the sub-style:

- Playfair: early bar and line charts.
- Nightingale: coxcomb / polar area chart.
- Minard: geographic flow map with width encoding quantity.

Prompt cue:

```text
A vintage statistical graphic in the tradition of {Playfair/Nightingale/Minard}. {SUBJECT}. {BAR/LINE/COXCOMB/FLOW MAP}. Hand-engraved appearance, copperplate typography, cream parchment, hatching and stippling, rigorous historical gravitas.
```

### Editorial / Natural-History Plate

For the broad NatGeo-like mode, load `references/editorial-infographic-ability.md`. Keep it as the detailed child reference for:

- atlas reconstructions
- transparent anatomy
- object evolution timelines
- dark expedition cutaways
- behavior sequences
- technical machine cutaways
- energy/system flows
- evolutionary or geologic branch diagrams

## Prompt Assembly

Use the parent `gpt-image-2` 5-part structure:

```text
[SCENE]: design school, medium, background, composition
[SUBJECT]: story, data, hero visual, information architecture
[DETAILS]: exact title, labels, legend, marks, palette, typography
[USE CASE]: museum plate, editorial spread, classroom poster, social data portrait, academic chart
[CONSTRAINTS]: positive final-state descriptors; render text exactly once; preserve chosen school
```

## Quality Bar

Before handoff:

- One design school is named explicitly.
- The viewer can say what they learned.
- Exact text is quoted.
- The prompt specifies typography and medium.
- Labels are short.
- The desired final state is phrased positively.
- Dense text uses the most careful text-rendering setting available.
