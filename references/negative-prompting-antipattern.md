# Negative Prompting Is an Anti-Pattern (image generation)

A research-backed reference for why "avoid X / no Y / without Z" phrasing in the prompt body fails on GPT Image 2 and most modern diffusion image models — and what to write instead.

**This file mirrors the canonical version in `negative-prompting-antipattern.md` with image-generation examples.** The architectural reasoning is identical (CLIP-style text encoders + attention transformers cannot represent negation). Update both if the canonical answer changes.

---

## TL;DR

**Negative phrasing in the prompt body is an anti-pattern on GPT Image 2 and on every modern T2I/edit model that lacks a separate `negative_prompt` parameter.** Naming the bad concept embeds it as a positive token. Always rewrite as positive descriptors of the *desired* state.

| Don't write | Write instead |
|---|---|
| "no watermark" | (delete — modern models don't add watermarks unless asked) |
| "no extra text, no duplicate text" | "render the headline once, exactly as quoted: \"…\"" |
| "no logo drift" | "preserve logo geometry, identical typeface and proportions" |
| "no waxy skin, no airbrush" | "matte natural skin texture, visible pores, fine surface imperfections" |
| "no extra fingers, no deformed hands" | "anatomically natural hands, five fingers per hand, correct knuckle articulation" |
| "no other characters, no extra people" | "single subject in frame, isolated against the background" |
| "no border, no frame" | "edge-to-edge composition, full-bleed image" |
| "no modern objects" | "1791 Saint-Domingue plantation aesthetic, hand-sewn linen, period-accurate props only" |
| "no AI artifacts, not generated-looking" | "photographic capture aesthetic, real-world materials, physical lighting, organic film grain" |
| "avoid plastic-looking" | "matte natural surface, scattered micro-imperfections, real-world wear" |

---

## Why it fails (the architectural reason)

The Codex built-in GPT Image 2 workflow gives you prompt instructions and optional labeled reference images, not a separate `negative_prompt` channel. There is no special place where suppressed concepts become invisible to the model.

That leaves only in-prompt phrasing — and that fails for two compounding reasons:

1. **CLIP text encoders cannot represent negation.** Recent research has proven this is a *fundamental geometric limitation*: "no CLIP-like joint embedding space can correctly represent negation while simultaneously handling basic descriptions, attribute binding, and spatial relationships." The negation token "no" / "not" / "avoid" / "without" lacks an immediate visual counterpart, so it gets dropped or treated as noise. The remaining tokens — the very nouns you wanted to suppress — get embedded with full positive weight.

2. **Attention treats every token as a candidate concept.** Transformer attention processes all tokens regardless of negation context. "no watermark" → embeds "watermark". "avoid extra fingers" → embeds "extra fingers". "no logo drift" → embeds "logo drift". Telling the model what to suppress is mechanically equivalent to *naming the thing you want it to render*.

Empirically validated in the **CVPR 2024 paper "Do not think about pink elephant!"** which showed DALL-E 3 *exaggerates* the forbidden concept when told to exclude it. The pink elephant problem is real and architectural.

---

## What to do instead

### Replace every negation with a positive description of the desired state

The brain trick: don't ask "what do I want to avoid?" — ask "what do I want to see?"

| Failure mode | Bad (negation) | Good (positive description) |
|---|---|---|
| Plasticky skin in portraits | "no waxy skin, no airbrush, no plastic" | "matte natural skin texture, visible pores, scattered freckles, fine surface imperfections" |
| Extra/deformed hands | "no extra fingers, no deformation" | "anatomically natural hands, five fingers per hand, correct knuckle articulation" |
| Modern artifacts in period work | "no modern uniforms, no helmets, no cars" | "1791 Saint-Domingue plantation aesthetic, hand-sewn linen, bare feet, machetes, period-accurate props only" |
| Text duplication | "no extra text, no duplicate" | "render the headline once, exactly as quoted: \"HEADLINE TEXT HERE\"" |
| Watermark | "no watermark" | (no replacement — modern models don't add watermarks unless asked) |
| AI-look | "no AI artifacts, not generated-looking" | "photographic capture aesthetic, real-world materials, physical lighting, organic film grain" |
| Identity drift in edits | "preserve face, do not change features" | "PRESERVE: identical face geometry, same eye color, same hairline, same skin tone" (positive preserve list) |
| Background clutter | "no extra objects, no clutter" | "single subject in frame, isolated against an even neutral grey background" |
| Border/frame | "no border, no frame" | "edge-to-edge composition, full-bleed image, no margins" — wait, that's negation again. Better: "edge-to-edge composition, full-bleed image, image content extends to all four edges" |

### When the failure mode genuinely has no positive equivalent

Some failures (e.g., "do not include text" when text-rendering is on by default) genuinely can't be expressed positively in the prompt body. In those cases:

1. **Use composition instead.** Choose the right aspect ratio, reduce text density, and use an edit/mask pass if you need to replace a region.
2. **Remove the *trigger surfaces* in references.** If `image_urls[i]` shows a watermarked stock photo, the model reads it. Replace the reference image — don't try to talk the model out of it.
3. **Drop the unwanted detail entirely** rather than naming it. Silence beats "no watermark" — the model fills silence with the most-likely default, which on a clean prompt is often nothing.

---

## Words to scrub from prompt bodies

These words *all* trigger the pink elephant effect when followed by a noun:

- `avoid`
- `no` (when used as negation: "no watermark", "no extra text")
- `not` / `n't`
- `without`
- `don't` / `do not`
- `never`
- `exclude`
- `omit`
- `skip`
- `free of`
- `stop`

When found in a prompt being drafted, *flip the entire phrase to a positive descriptor of the desired alternative*. If no positive alternative exists, delete the phrase.

---

## Two important nuances

### 1. The PRESERVE list is the killer feature — and it's positive

GPT Image 2's edit workflow rewards explicit `PRESERVE:` lists *as positive instructions* about what to keep. This is how you stop drift. It is NOT negation:

```
✅ PRESERVE: face, body shape, pose, background, lighting, framing, hair, skin tone, eye color
❌ Don't change the face. Avoid altering body. No background drift.
```

The first version reinforces the desired identity tokens with full attention weight. The second version embeds the change-vector tokens (change, alter, drift) and degrades preservation.

Repeat the PRESERVE list **every** iteration. Drift compounds.

### 2. CONSTRAINTS sections in the 5-part structure must also be positive

The 5-part prompt structure ([SCENE] → [SUBJECT] → [DETAILS] → [USE CASE] → [CONSTRAINTS]) traditionally placed negations in slot 5. Flip them:

```
✅ [CONSTRAINTS]: render text exactly once, single subject in frame, period-accurate props only,
   matte natural skin texture, anatomically natural hands.

❌ [CONSTRAINTS]: no watermark, no extra text, no duplicate text, no logo drift, no extra fingers.
```

The slot is still useful — it just needs positive descriptors of the desired state, not negations of the unwanted state.

---

## Migration: how to retrofit existing prompts

For any existing prompt with negation language, run this cleanup:

1. **Find every `avoid|no|not|without|don't|never|exclude|skip|omit|free of` followed by a noun.**
2. **For each match, ask: "what would the *desired* state look like?"** Write that.
3. **If you can't articulate a positive alternative**, the phrase is doing nothing useful — delete it.
4. **Re-read the prompt as a whole.** It should read as a *description of what should be in the frame*, not a list of things the model should avoid.

A clean prompt names only what should appear. It is shorter, denser, and more decoder-friendly than the same prompt with an avoid block.

---

## Sources

- [Hwang et al., "Do not think about pink elephant!" (CVPR 2024)](https://openaccess.thecvf.com/content/CVPR2024W/ReGenAI/papers/Hwang_Do_Not_Think_About_Pink_Elephant_CVPRW_2024_paper.pdf) — the foundational empirical demonstration that diffusion models exaggerate forbidden concepts. DALL-E 3 specifically tested.
- ["Negation: A Pink Elephant in the Large Language Models' Room?" (arXiv 2025)](https://arxiv.org/html/2503.22395v2) — extends the analysis to language models broadly.
- ["Is CLIP ideal? No. Can we fix it? Yes!" (arXiv 2025)](https://arxiv.org/html/2503.08723v1) — proves the geometric impossibility of negation in CLIP-style joint embeddings.
- ["Understanding the Impact of Negative Prompts: When and How Do They Take Effect?" (arXiv 2024)](https://arxiv.org/html/2406.02965v1) — separates true negative-guidance (CFG hook, only available with `negative_prompt` param) from in-prompt negation.
- Canonical sibling reference: `negative-prompting-antipattern.md` (video-gen examples, same architectural argument).

---

## Status

Codified 2026-04-26 alongside the seedance-master sibling, after observing persistent VAE-decoder gridding on a maroon-scout video test that did *not* respond to an "avoid grid, no mesh, no halftone" anti-pattern block — almost certainly *worsened* by it. Same architectural mechanism applies to GPT Image 2: no `negative_prompt` param, CLIP encoder, attention-based diffusion. Default suffix and templates flipped to positive-only the same day.
