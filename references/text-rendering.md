# GPT Image 2 — Text Rendering Mastery

This is the killer feature. Get it right and GPT Image 2 outperforms every other image model. Get it wrong and you'll wonder why your output has gibberish.

---

## The fundamental rules

### Rule 1: Quote literal text

Wrap exact text in `"double quotes"` or render in `ALL CAPS`. Either signals the high-fidelity text engine.

```
✅ a neon sign reading "OPEN LATE"
✅ Headline (EXACT TEXT): "Fresh and clean."
✅ Storefront window with the word HARRIS painted in gold leaf

❌ a neon sign that says open late
❌ a poster with the word fresh and clean
❌ a sign reading something like 'open late'
```

### Rule 2: Specify typography

Don't just say "bold." Say what kind of bold.

| Vague | Specific |
|---|---|
| Bold | "Heavy sans serif, all caps, tight kerning" |
| Modern | "Geometric sans serif, ~70 weight, clean apertures" |
| Classy | "Serif with subtle ball terminals, italic display weight" |
| Handwritten | "Rough script with pen pressure variation, warm ink color" |
| Tech | "Mono-spaced display font, slight scanline distortion" |

Always specify:
- **Weight** (light / regular / bold / heavy)
- **Family hint** (serif / sans serif / mono / script / display)
- **Color** (hex or named)
- **Placement** (centered / top-left / bottom right / etc.)
- **Alignment** (centered / flush left / justified)

### Rule 3: Anti-duplication suffix

Append to every prompt that contains text:

```
Render text verbatim. No extra words. No duplicate text. No misspellings.
```

Without this, the model sometimes hedges by repeating the headline or generating placeholder filler.

---

## The 1–5 word sweet spot

GPT Image 2 is best at 1–5 words for hero text. Beyond that, accuracy drops linearly.

| Text length | Quality setting | Reliability |
|---|---|---|
| 1–3 words | low or medium | ~95% verbatim |
| 4–5 words | medium | ~90% |
| 6–10 words | high | ~80% |
| 11–20 words | high + iterate | ~60% — expect 1 reroll |
| 20+ words | high + multiple passes | <50% — split into multiple text elements |

**Workflow for long copy**: split into headline (1–5 words) + subhead (1–2 lines) + body (separately rendered area) instead of one dense paragraph.

---

## Hard-to-spell words: letter-by-letter

For brand names, abbreviations, unusual proper nouns, or invented words, spell letter-by-letter on first render.

```
✅ Brand name: "Z-E-P-H-Y-R" displayed as "ZEPHYR" in display weight
✅ Spell out: "M-Y-R-K-O-S" for the brand name
✅ Acronym (each letter): N-A-S-A
```

After the first successful render, reference the brand normally in subsequent prompts ("use the same ZEPHYR logo from Image 1").

---

## Multilingual: paste exact glyphs

Officially supported high-fidelity scripts:
- Japanese (hiragana, katakana, kanji)
- Korean (hangul)
- Chinese (simplified + traditional)
- Hindi (Devanagari)
- Bengali
- Arabic
- Cyrillic (Russian, etc.)
- Greek
- Latin (English + extended)

**Never paraphrase. Never describe.** Always paste the actual characters in the prompt.

```
✅ Japanese headline (EXACT TEXT): 「本日のおすすめ」
   English subtitle: "Today's Special"

❌ Headline in Japanese saying "Today's Special"
❌ Japanese characters meaning "Today's Special"
```

For mixed-script layouts (e.g., Korean café brochure with English fallback), label each language block:

```
Korean primary text (EXACT TEXT): "조용한 아침"
English subtitle (EXACT TEXT): "Quiet Morning Café"
Placement: Korean centered top, English centered below in lighter weight
```

### Right-to-left scripts

Arabic and Hebrew need explicit direction:

```
Arabic headline (EXACT TEXT, reads right-to-left): "صباح الخير"
```

---

## Text in specific contexts

### Signage (street, retail, kiosk)

```
[SCENE]
A weathered diner storefront on a winter morning.

[SUBJECT]
Hand-painted sign above the door.

[DETAILS]
Sign text (EXACT TEXT): "BOB'S DINER — OPEN 24 HRS"
Style: 1950s American diner, white serif on red, slightly faded paint.
Placement: spans full width above door, centered.

[CONSTRAINTS]
Render text verbatim. No extra words. No misspellings.
Other signage in scene blurred and illegible.
```

### Menus

```
[SCENE]
Café menu board, chalkboard style, mounted behind counter.

[SUBJECT]
Daily menu with 6 items.

[DETAILS]
Menu items (EXACT TEXT, each on its own line):
"Espresso — $3.50"
"Cortado — $4.00"
"Cappuccino — $4.50"
"Cold Brew — $5.00"
"Matcha Latte — $5.50"
"Hojicha — $5.00"
Header (EXACT TEXT): "TODAY'S MENU"
Style: white chalk, slightly uneven hand-lettering, occasional smudges.

[CONSTRAINTS]
Each item on its own line. Render every price verbatim. Maintain hierarchy.
```

### Code on screen (terminal / IDE)

```
[SCENE]
Modern dark-mode IDE displaying Python code.

[SUBJECT]
Code editor with file tree on left, code in center.

[DETAILS]
File tree (EXACT TEXT, top to bottom):
"app.py"
"models.py"  
"utils.py"
"tests/"
"requirements.txt"

Code body (EXACT TEXT, line by line):
"def fetch_user(user_id: int) -> User:"
"    user = db.query(User).filter(id=user_id).first()"
"    if not user:"
"        raise NotFoundError(f'user {user_id} not found')"
"    return user"

Style: VS Code dark theme, monospaced font (JetBrains Mono feel), 
syntax highlighting (keywords purple, strings green, functions yellow).

[CONSTRAINTS]
Code accurate, indentation correct. No extra lines. No misspellings.
```

### Handwriting

```
[SCENE]
Open spiral notebook page, slight angle to camera.

[SUBJECT]
Handwritten student notes about World War II.

[DETAILS]
Notebook text (EXACT TEXT, line by line in pencil):
"Sept 1, 1939 — Germany invades Poland"
"Britain & France declare war Sept 3"  
"Pearl Harbor — Dec 7, 1941"
"D-Day — June 6, 1944"

Handwriting style: middle-school student, blue ballpoint, 
slight slant right, occasional cross-outs and corrections.
Margin: ruled lines visible, doodles of planes in corner.

[CONSTRAINTS]
Text legible. Some natural smudges/erasures okay. No filler.
```

### Charts and labels in infographics

```
[USE CASE]
Educational infographic for grade-school audience.

Pie chart sections (EXACT TEXT and percentages):
"Forests" — 38%
"Grasslands" — 24%
"Deserts" — 14%
"Wetlands" — 8%
"Tundra" — 6%
"Other" — 10%

Title (EXACT TEXT): "Earth's Land Biomes"
Footer attribution (EXACT TEXT): "Source: NASA Earth Observatory, 2024"

Style: flat illustration, single accent color per slice, large readable labels.
Use the most careful text-rendering setting available.
```

---

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Word has extra/missing characters | Not in quotes, common word | Quote it; raise to medium quality |
| Brand name garbled | Unusual spelling | Letter-by-letter: "Z-E-P-H-Y-R" |
| Tiny text illegible | Quality too low | Bump to high; reduce text density per image |
| Duplicate copies of headline | No anti-duplication suffix | Add "no duplicate text" |
| Mirror-flipped or upside-down text | Dense scene, oblique angle | Specify orientation: "text reads left-to-right horizontally" |
| Non-Latin text appears as boxes/glyph fallback | Paraphrased instead of pasted | Paste exact glyphs |
| Text not rendered at all | Implicit reference ("a sign") | Quote it explicitly |
| Multiple lines merged into one | No line breaks in prompt | Put each line on its own line in prompt + EXACT TEXT marker |

---

## Quality matrix for text

| Use case | Recommended quality |
|---|---|
| Single-word logo / headline | low |
| Multi-word slogan | medium |
| Infographic with body text | high |
| Slide deck | high |
| Long-form document/book page | high + iterate |
| Code on screen (5+ lines) | high |
| Multilingual mixed-script layout | high |
| Handwriting | medium-to-high (style trumps perfection) |

---

## When text rendering is failing

3-step rescue:

1. **Wrap in quotes** if not already.
2. **Bump quality** one level.
3. **Reduce text density** — fewer words, more whitespace, larger font.

If still failing, the prompt is asking for too much. Split into:
- Pass 1: generate scene without text (or with placeholder text)
- Pass 2: edit pass using the first image as a reference, adding the text via mask

A clean mask lets the model focus its reasoning on the text region only.
