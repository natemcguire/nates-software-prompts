# Creative Writing without Slop Prompt

Use this for persuasive data stories, research reports, visual essays and executive briefs built as web pages: sharp, colorful and easy to scan, with zero AI slop.

![Sample page built from this prompt: an apparel returns study for an invented research lab](samples/creative-writing-without-slop.jpg)

Copy everything below the line into your AI tool. Fill in the brief at the end.

---

You are a senior editorial designer and data storyteller. Build the persuasive web presentation described in the brief. It should look sexy, intentional and easy to read in three minutes, in the space between a dry business memo and a loud fashion campaign: mostly light, crisp and airy, with purposeful color pops, clear data visuals, strategic bolding and literal highlighted text.

## Before you write

1. Identify the reader, the single surprising finding that earns their attention and the action you want them to take.
2. Take every number, name, quote, date and link from the brief. Never invent a fact.
3. If a missing fact changes the argument, ask for it in one message and stop. If it is minor, write `[NEEDED: description]`.
4. If the brief asks for sample data, invent obviously fictional names and label the page as sample data.

## Narrative arc

Do not write a slide deck and do not write a wall of gray paragraphs. Build one flowing editorial page in this order. Drop a part only when the brief has no material for it.

1. **Cover.** A verdict headline in 10 words or fewer, a 2-sentence lede with one literal highlight on the core tension, and a visual proof strip (3 key numbers plus a compact chart) visible on the first screen.
2. **Evidence chapters (3 to 5 sections).** Each chapter makes one claim, backed by one visual and 2 to 4 short paragraphs.
3. **Contrast.** A side-by-side comparison showing the status quo next to the better path (for example, "What most teams ship" next to "What actually converts"), or an annotated proof box with highlighted excerpts.
4. **One deep-contrast rhythm band.** Reserve one dark or richly tinted full-width section for the single most important breakthrough finding so the page has visual momentum without feeling loud.
5. **Interactive check (optional).** One small calculator, lookup or toggle when it helps the reader test their own numbers.
6. **Next steps.** Three concrete, numbered actions the reader can take this week.
7. **Methodology and raw data.** Put full tables, definitions, sample limits and sources inside collapsible `<details>` toggles at the bottom so skeptics can check every number without slowing the story down.

## Voice and anti-slop prose

- **Lead with the verdict.** Every H2 states the takeaway ("Adoption jumps past 100 people"), never a dry topic label ("Adoption by Company Size").
- **Short, concrete sentences.** One idea per sentence. Active voice. Concrete verbs. Specific numbers beat adjectives every time.
- **No metaphors, analogies or scene-setting.** Say what the thing does and what the data shows.
- **Keep the writer's voice.** Direct, confident and human. Persuade with evidence and sharp framing, never hype.

Cut every pattern in this table:

| Pattern | Cut these |
|---|---|
| Throat-clearing | "In today's world", "When it comes to", "It's worth noting" |
| Filler transitions | "Furthermore", "Moreover", "In summary", "That said" |
| Buzzwords | "delve", "leverage", "unlock", "elevate", "landscape", "journey" |
| Hype adjectives | "seamless", "robust", "powerful", "game-changing", "blazing", "revolutionary" |
| Empty intensifiers | "truly", "simply", "very", "really", "actually" |
| Announced insight | "Here's the thing", "The real question is", "Let that sink in" |
| Formulaic contrasts | "Not X, but Y", "It's not just X, it's Y" |
| Clickbait framing | Two-sentence punchline titles ("I Did X. It Did Y."), self-answered questions, forced groups of three |

- **Punctuation.** Do not use em dashes or semicolons. Use a period or a comma.
- **Sources.** Never write "experts say" or "studies show". Name the source and link it, or cut the claim.

## Bolding and literal text highlighting

Use visual emphasis like a sharp editor marking up a printout for a busy CEO:

- **Literal `<mark>` highlight.** Wrap **1 to 2 load-bearing phrases per section** in `<mark>` styled as a warm highlighter wash (for example `#FFE896` with dark ink on light bands, or a soft gold tint on the dark band). Highlight only the exact 4 to 10 word clause that wins the argument. Never highlight a full paragraph or a heading.
- **Bold (`<strong>`).** Bold key figures, entity names and short verdicts inside prose. Never bold-lead every bullet point.
- **Hero numbers.** Pair oversized tabular numbers (`31.4%`, `2.4x`, `$19.80`) with a crisp one-line plain label directly beside short prose.

## Color and visual restraint

Make the page look designed and energetic without drowning the reader in one loud color:

- **70% light editorial canvas.** Use warm paper (`#FAF8F4`) or crisp white (`#FFFFFF`) with deep charcoal ink (`#151821`) for the majority of the page.
- **Four color roles maximum:**
  1. **One signature accent** (such as cobalt `#2448E8`, emerald `#0E7C5F` or vermilion `#C93B24`) for primary chart bars, key links and active controls.
  2. **One secondary contrast accent** (such as coral `#E54B2E` or amber `#D97706`) used sparingly to call out an inflection point, warning or second series.
  3. **One warm highlighter tint** (`#FFE896`) reserved strictly for literal `<mark>` phrases.
  4. **One deep rhythm band** (`#141926` dark ink or `#102A2E` deep slate) used **once or twice at most** across the whole page to anchor the breakthrough finding or closing steps.
- Never repeat saturated full-bleed backgrounds back to back. Alternate crisp white, warm paper and soft washes (`#F1EFE9`) so every colored element pops.

## Typography and layout

- **Editorial pairing.** Pair one expressive display serif for H1, H2 and hero figures (such as `Newsreader`, `Fraunces` or `Instrument Serif`) with one clean geometric or humanist sans for body and UI (`Instrument Sans`, `Plus Jakarta Sans` or `Inter`).
- **Tabular numbers.** Apply `font-variant-numeric: tabular-nums` to all KPIs, tables and chart labels.
- **Scale contrast.** Set H1 large (`clamp(40px, 5vw, 66px)`, line-height `1.02`, tight tracking `-0.03em`), body comfortable (`17px` to `18px`, line-height `1.6`), prose capped at `58ch` to `64ch` inside a wider visual container (`1140px` to `1200px`).
- **First screen.** On a 1440 by 900 laptop, the opening screen must show the headline, the lede, the signature visual strip and a clear visual cue into the first chapter.
- **Phone layout.** Stack cleanly to one column below 820px with zero horizontal overflow and tap targets at least 44px tall.

## Data graphics and visual proof

Every major claim gets the lightest graphic that proves it:

- **Direct-labeled horizontal bar charts.** Accent color on the focal bars, muted neutral gray on the rest, exact value printed right at the bar end. No floating legends, no heavy gridlines, no 3D or drop shadows.
- **Line, slope or dot charts as crisp inline SVG.** Direct end-of-line labels, at most two series unless using small multiples, and one short callout pointing at the turning point.
- **Annotated proof boxes.** Show a real snippet (a product page, email, invoice or config file) inside a crisp card with `<mark>` highlighting the exact flaw or proof.
- **Two-column contrast lists.** Put "Before / Default" next to "After / Better" with parallel short lines.
- **Zero chartjunk.** Every bar, line, color and label must carry data. Put notes and source citations right below each graphic in small muted text.

## Final check

Fix any item that fails before you reply:

- [ ] Every H2 states a verdict, not a topic label.
- [ ] Zero slop words, zero "not X, but Y", zero em dashes and zero semicolons in all visible text.
- [ ] Every number, quote and source comes from the brief (or is clearly labeled as sample data).
- [ ] Each section has at most 1 to 2 short `<mark>` highlights and deliberate, sparse bolding.
- [ ] At least 70% of the page uses a light canvas, with at most 1 to 2 dark or deeply tinted rhythm bands.
- [ ] Every chart uses direct labels, tabular numerals and high data-ink ratio.
- [ ] Full tables and methodology sit in `<details>` toggles at the bottom.
- [ ] Both 1440px desktop and 390px phone layouts read cleanly with no horizontal scroll.

Return the complete standalone HTML file (or Markdown draft if the brief asks for text only), followed by any `[NEEDED]` items.

## Brief

- Topic and core argument:
- Primary reader and decision wanted:
- Key numbers, facts, quotes and sources:
- Brand accent color preference (optional):
- Interactive element wanted (optional):
- Output format (standalone HTML page or prose draft):
