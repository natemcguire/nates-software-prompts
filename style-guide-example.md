# Visual style guide (example)

A finished example of [visual-style-guide.md](visual-style-guide.md): the guide we use for client reports (dashboards, business reviews, proposals and decks). Figures in examples are made up.

- Readers: business owners and their teams, who are not technical, and our own team.
- Tone: plain, confident, specific.
- Base look: our proposal design. Hanken Grotesk, light large headings, light big figures in a bordered stat box, a blue-violet accent `#4C5FE0` on white.
- Scanning aids stay: numbered section labels, one-line ledes, bold key facts, callouts.

Each rule names its source in brackets:

| Tag | Source |
|---|---|
| [Tufte] | Edward Tufte, *The Visual Display of Quantitative Information*, 2nd ed., 2001 |
| [Knaflic] | Cole Nussbaumer Knaflic, *Storytelling with Data*, 2015 |
| [Carbon] | IBM Carbon Design System: type tokens, spacing tokens, data visualization |
| [GOV.UK] | GOV.UK Design System and the GOV.UK content style guide |
| [Ours] | Our own decision, where the four references are silent or our readers differ. Most [Ours] values come from our proposal design. |

## Two densities

A page is one of two kinds. Do not build something in between.

| | Dashboard | Proposal, report or deck |
|---|---|---|
| Job | Read it fast and act | Read it once, in order |
| H1 | 30 / 1.2, weight 500 (26 on phones) | 58 / 61, weight 360 (40 on phones) |
| H2 | 22 / 1.25, weight 500 (20 on phones) | 32 to 46 / 1.12, weight 360 (32 on phones) |
| H3 | 16.5, weight 550 | 19, weight 550 |
| Intro and lede | 16 to 16.5 | 19 to 20 |
| Above an H2 | 28 (22 on phones) | 104 (48 on phones) |
| Big figure | 30, weight 400 (26 on phones) | 40, weight 350 (30 on phones) |
| Table cell padding | 8 | 13 |
| Page width | 1320 | 1180 or less |

The sizes in the rest of this guide are the proposal's. Where this table differs, a dashboard follows the table. A page that people open every day is a dashboard. A page that is read once is a proposal [Ours].

### Lists and to-do lists on a dashboard

- A list is rows with 1px rules. Never a card for each item.
- On a computer a row uses the whole width. The action and its detail are on the left. Who, amount, source or the answer buttons have their own columns on the right, in the same place on every row.
- On a phone a row is one column. The facts go on one line under the action, the amount first. Answer buttons go across the width and are 44px tall or more.
- The action is the heaviest text in the row. The detail is soft gray under it.
- A finished item is struck through and shorter than an open one. Its long text is closed.
- The first item shows on the first screen, on a phone too.

## Quick reference

| Area | Rule |
|---|---|
| Type | Hanken Grotesk, weights 300 to 600, for everything. Fallback `-apple-system, "Segoe UI", sans-serif`. Tabular figures everywhere. |
| Scale, proposals | H1 58/61 360 · H2 32 to 46/1.12 360 · H3 19/26 550 · lede 19/29 400 · intro 20/31 400 · body 16.5/26 400 · table 14.5/21 · caption 13 to 15 · minimum 13 |
| Phones, proposals | H1 40 · H2 32 · H3 19 · body 16 · lede 17.5 |
| Case | Sentence case for every heading, title, label and button. No block capitals. |
| Emphasis | Headings and big figures are light (330 to 360). Bold (600) marks the one or two key facts in a paragraph. No italics. Underline only on links. |
| Ink | Ink `#1E1E2A` · mid `#484A66` · soft `#5C5D70` · faint `#6B6C80`. Every text color is 4.5:1 or more on white. |
| Surfaces | White page · wash `#F7F7FB` · tint `#E9ECFD` · line `#E3E3EC` · hair `#EDEDF3` |
| Accent | `#4C5FE0` for the focus series, numbers and buttons. Links `#3A4BC4`. |
| Status | Good `#1f7a44` · warning `#A85C12` · bad `#b42318`, always with a word or a sign. Amber `#C4701C` for marks only. |
| Charts | Series in this order: `#4C5FE0` `#F08A3C` `#1AA88A` `#E0AC10` `#C4479B`. Context gray `#BFC1CF`. Gridlines `#EDEDF3`, baseline `#C9CAD6`. |
| Chart titles | State the takeaway as a sentence. The topic and series names go in one line under it. |
| Focus | A chart with one point gets the accent on that series and gray on the rest. |
| Stat box | 1px `#E3E3EC` border, 16px corners, equal columns with 1px dividers. Label on top in soft gray, figure 40px weight 350 under it, all figures on one line. |
| Boxes | Charts sit in the same 1px, 16px-corner box. Callouts are tint boxes with 14px corners, no rule. |
| Spacing | 4, 8, 12, 16, 24, 32, 40, 48, 72, 104 px. 28 above an H2 on a dashboard, 104 in proposals. |
| Tables | 1px `#E3E3EC` row rules, no vertical rules, no stripes. Header 14 to 15px regular soft gray. Total row weight 600 with a 1px ink rule above. |
| Access | Text 4.5:1, chart marks under 3:1 get labels and a table view. Never color alone. Alt text on every image. |

## 1. Typography

### Typefaces

| Use | Face | Weights | Why |
|---|---|---|---|
| Headings | Hanken Grotesk | 360 for H1 and H2, 550 for H3 and H4 | Light large headings read calm and leave weight for the facts [Ours] |
| Body | Hanken Grotesk | 400, 500 for item titles | One family keeps the page quiet [Carbon] |
| Bold facts | Hanken Grotesk | 600 | The one weight that marks a key fact [GOV.UK] use bold sparingly |
| Big figures | Hanken Grotesk | 330 to 350 | Light figures, as in the proposal's stat box [Ours] |
| Code and IDs | `ui-monospace, "SF Mono", Menlo, monospace` | 400 | Only for codes and commands [Carbon] |

Loaded from Google Fonts: `family=Hanken+Grotesk:wght@300..600`.

### Type scale

| Style | Size / line height | Weight | Letter spacing | Use |
|---|---|---|---|---|
| H1 | 58 / 61 (40 on phones) | 360 | -0.028em | Page title, one per page |
| H2 | `clamp(32px, 3.4vw, 46px)` / 1.12 | 360 | -0.028em | Section title |
| H3 | 19 / 26 | 550 | -0.005em | Subhead inside a section, chart title |
| H4 | 15 / 21 | 550 | 0 | Column or card title |
| Intro | 20 / 31 | 400, soft gray | 0 | Paragraph under the H1 |
| Lede | 19 / 29 | 400, ink | -0.005em | First line of a section, the takeaway |
| Body | 16.5 / 26 (16 on phones) | 400, soft gray | 0 | Paragraphs, list items |
| Table | 14.5 / 21 | 400, ink | 0 | Table cells |
| Caption | 13 to 15 / 1.45 | 400, soft gray | 0 | Sources, chart subtitles, stat notes |
| Label | 13 | 500, accent | 0.01em | Section numbers "02 / 06" |
| Big figure | 40 / 46 (30 on phones) | 350 | -0.03em | Figures in a stat box |
| Step number | 28 to 32 | 330, accent | 0 | Numbered steps and priorities |

Sources: [Carbon] productive type scale for the steps between sizes, [GOV.UK] 16px minimum body on phones, [Ours] sizes and weights from the proposal.

- Do: one H1, then an H2 per section, then an H3 for any run of two or more paragraphs.
- Don't: skip a level, or use bold body text as a fake heading.

### Bold, italic, caps and underline

| Style | Allowed | Not allowed | Source |
|---|---|---|---|
| Bold (600) | The one or two facts a skimmer must catch in a paragraph: an amount, a date, an owner, an action. Lead-ins that name a list item. Total rows. | Headings, big figures, whole sentences, more than two per paragraph | [GOV.UK] [Knaflic] |
| Italic | Book titles in citations only | Emphasis, notes, quotes | [GOV.UK] |
| Capitals | Acronyms (COGS, CFO, API) | Block capitals, uppercase labels | [GOV.UK] |
| Underline | Links | Emphasis | [GOV.UK] |

- Do: "Customers owe **$84,000** on open invoices."
- Don't: "**Customers owe $84,000 on open invoices, and $21,000 of it is past due.**"

### Numerals

- Tabular figures on the whole page (`font-variant-numeric: tabular-nums`), as in the proposal, so columns and stat rows line up [Ours] [Carbon].
- Numbers in tables are right-aligned. Text is left-aligned [GOV.UK].

## 2. Color

### Core palette

| Role | Hex | Contrast on white | Use |
|---|---|---|---|
| Page | `#FFFFFF` | | Every page, chart and box [Tufte] |
| Wash | `#F7F7FB` | | Hover rows, counters |
| Tint | `#E9ECFD` | | Callouts, active sidebar item, the "Do" box on risks |
| Line | `#E3E3EC` | | Box borders, table rows, section rules |
| Hair | `#EDEDF3` | | Gridlines, rules inside lists |
| Ink | `#1E1E2A` | 16.5:1 | Headings, figures, table cells, bold facts |
| Mid | `#484A66` | 8.6:1 | Sidebar links, text on tint (7.3:1) |
| Soft | `#5C5D70` | 6.5:1 | Paragraphs, labels, captions |
| Faint | `#6B6C80` | 5.1:1 | Axis ticks, counters |
| Accent | `#4C5FE0` | 5.2:1 | Focus series, step numbers, buttons, focus ring |
| Accent dark | `#3A4BC4` | 7.0:1 | Links, section labels, button hover |
| Pale | `#C5CCF8` | 1.6:1 | Background bars only, such as standing work on a timeline |

Change from the a16z look: ink `#0e0f12` became `#1E1E2A`, the accent `#1b64be` became `#4C5FE0`, and paragraphs moved from dark gray to soft gray `#5C5D70`, as in the proposal [Ours].

### Semantic colors

| Meaning | Text | Background | Rule |
|---|---|---|---|
| Positive, done | `#1f7a44` | `#ebf5ef` | Always with a sign or a word: "+7%", "Done" |
| Warning, ending | `#A85C12` | `#FDF3E8` | `#C4701C` (3.7:1) is for marks and rules only, never text |
| Negative, needs attention | `#b42318` | `#fbeeec` | |
| Neutral, open | `#484A66` | white with a 1px line | |

Status colors mean status only. A chart series never uses them [Carbon].

### Data palettes

| Palette | Values | Use | Source |
|---|---|---|---|
| Categorical | `#4C5FE0` blue, `#F08A3C` orange, `#1AA88A` aqua, `#E0AC10` yellow, `#C4479B` magenta, in that order | Series that are the subject. At most 5 in a chart. | [Carbon] fixed slot order |
| Focus | Accent `#4C5FE0`, context `#BFC1CF` | A chart with one point to make | [Knaflic] |
| Plan or target | Hatched `#8F91A5` on white | Plans next to actuals | [Tufte] |
| Sequential | `#9AA5F0` `#7383E8` `#4C5FE0` `#3A4BC4` `#27338F` | Ordered values, light to dark | [Carbon] |
| Reference line | `#6B6C80`, 1.5px dashed | Targets, break-even | [Tufte] |

Business stages keep one color each on every page: acquisition orange, sales blue, order setup yellow, fulfillment aqua, records magenta, customer ink [Ours].

### Validator results

Run on December 18, 2026 with the dataviz palette validator (`validate_palette.js`, light mode, white surface).

| Set | Result |
|---|---|
| Categorical, 5 slots, adjacent pairs | No check fails. PASS lightness band, chroma floor, color-blind separation (worst aqua and orange, ΔE 9.3 protan) and normal vision (ΔE 22.4). WARN: orange 2.50:1, aqua 2.99:1 and yellow 2.08:1 are under 3:1 on white. |
| Categorical, 5 slots, all pairs | FAIL: orange and yellow are too close (ΔE 4.6 deutan, 9.4 normal). Rule: orange and yellow never share a chart unless every mark carries its name. |
| Categorical, first 3 slots, all pairs | No check fails. Same contrast WARN for orange and aqua. |
| Categorical, slots 1, 2, 3 and 5, all pairs | No check fails. WARN: magenta and aqua at ΔE 7.0 deutan, so they need direct labels when both appear. |
| Sequential, 5 steps | ALL PASS: lightness rises in order, steps are visible, the light end is 2.33:1, one hue. |
| Sequential starting at `#CFD4FA` | FAIL: the light end is 1.45:1. Not used for data. |
| Focus pair `#4C5FE0` with `#BFC1CF` | Separation PASS (ΔE 30.2 protan). The gray fails the categorical band and chroma checks by design, since it is context. |

What the WARN means for us: a chart that uses orange, aqua or yellow also shows direct labels or a "Show as a table" view [Carbon] [GOV.UK].

- Do: blue for this year, gray for last year, when the point is this year.
- Don't: a different hue for each bar in one series.

## 3. Layout and hierarchy

### Grid and spacing

| Token | px | Use |
|---|---|---|
| 01 | 4 | Inside pills, between a figure and its note |
| 02 | 8 | Between list items, label to figure |
| 03 | 12 | Between a caption and its chart |
| 04 | 16 | Below a heading, between paragraphs |
| 05 | 24 | Inside stat cells, between boxes |
| 06 | 32 | Inside a chart box |
| 07 | 40 | Above an H3 |
| 08 | 48 | Page top |
| 09 | 72 | Between large blocks in a proposal |
| 10 | 104 | Above an H2 in a proposal |

Source: [Carbon] spacing scale, stretched at the top end to the proposal's 72 and 104 [Ours].

| Element | Laptop (1440) | Phone (390) |
|---|---|---|
| Sidebar | 248px, 1px divider, active item on tint | Top bar of page links |
| Reading column | up to 1180px, text at most 70 characters a line | Full width, 20px sides |
| Paragraph length | 3 lines at most (about 240 characters) | |

### Signal importance without decoration

Order of tools, strongest first: position, size, the accent color, then weight on a few facts. No shadows, gradients or colored panels [Tufte] [Knaflic].

- Every section: a number and count above the heading ("02 / 06") in accent dark, the H2, a lede in ink, then detail [GOV.UK].
- More space above a heading than below it [Carbon].
- Callouts: a tint box with 14px corners and mid-gray text. One per section at most [Knaflic].

### Stat box

| Part | Value |
|---|---|
| Box | 1px `#E3E3EC` border, 16px corners, no fill |
| Columns | `repeat(n, minmax(0, 1fr))`, equal widths, 1px dividers. Five figures drop to three per row under 1180px. Phones show two per row. |
| Cell | 22px top and bottom, 24px sides. Rows shared across cells (`grid-template-rows: subgrid`), so every figure sits on the same line even when a label wraps. |
| Label | Top of the cell, 15px soft gray, regular weight |
| Figure | 40px, weight 350, -0.03em, ink. Green or red only for a signed change. |
| Note | Under the figure, 13.5px soft gray |

- Do: four equal cells with short labels, "Gap, best to worst".
- Don't: a wider third column, or figures that sit at different heights.

### Page and slide templates

| Template | Page | Slide (1920 x 1080, 96px margins) |
|---|---|---|
| Title | Label, H1, intro paragraph, a stat box of 3 to 5 figures | Title 72px weight 360, subtitle 32px, client and date at the bottom left |
| Section | "02 / 06", H2, lede | Section number and title |
| Content | H2, lede, up to 5 bullets or 3 short paragraphs under H3s | Takeaway title 44px, up to 5 bullets at 28px |
| Data | Chart box with takeaway title, topic line, chart, source, "Show as a table" | Takeaway title, one chart, source at 18px |
| Summary | Decisions, owners and dates in a table, then a tint box with the one action | Three to five actions, each with an owner |

## 4. Information display

### Data-ink

- Remove what does not show data: 3D, shadows, decorative icons, background fills inside the plot [Tufte].
- The chart box is a 1px `#E3E3EC` border with 16px corners and 26px by 30px padding, as in the proposal [Ours].
- Gridlines: 1px `#EDEDF3`, at most 5 across a chart [Tufte].
- Baseline: 1px `#C9CAD6`. Bars start at zero [Tufte].
- Columns: at most 22px wide, 4px rounded top, 2px white gap between touching marks. Horizontal bars 16px with a 4px rounded end [Ours].
- Lines: 2px (1.75px on dense daily series). End dots 8px with a 2px white ring.

### Chart choice

| Job | Use | Avoid | Source |
|---|---|---|---|
| Compare amounts | Horizontal bars, largest first | Pie, donut | [Knaflic] |
| Trend over time | Line for many points, columns for 12 or fewer periods | Stacked areas with many series | [Knaflic] |
| This period against last | Columns, this year in accent, last year gray | Two bright hues | [Knaflic] |
| Part to whole | Stacked bar of up to 5 parts | Pie with more than 2 parts | [Knaflic] |
| Relationship | Scatter with a labeled outlier | Two y-axes | [Tufte] |
| One number | A stat box | A one-bar chart | [Knaflic] |
| Many similar series | Small multiples on one scale | One chart with 6 lines | [Tufte] |

### Titles state the takeaway

- The chart title is a sentence with the finding, 19px weight 550 in ink, as the proposal's figure captions [Knaflic] [Ours].
- The line under it is 15px soft gray. It names what is plotted and the period, with a swatch for each series [Knaflic].
- Do: "Every week since November 2 was below plan and below last year" then "Weekly sales, main store: Plan, This year, Last year".
- Don't: "Weekly sales, main store".

### Labels and legends

- Put the value on the last column or the end of a bar. Label the value the story is about [Tufte] [Knaflic].
- Name series in the subtitle line next to a swatch, in the order of the marks. No separate legend box [Knaflic].
- A single series needs no key.
- Label text is ink or soft gray. Text never takes a series color.

### Focus with one color

- If the chart makes one point, that series is `#4C5FE0` and the others are `#BFC1CF` [Knaflic].
- Prior years, "all unpaid" totals and secondary costs are context: gray. Plans are hatched gray.
- Gray series never carry the value label.

### Tables

| Rule | Value | Source |
|---|---|---|
| Rules | 1px `#E3E3EC` under every row, no vertical rules, no stripes | [Tufte] |
| Header | 14px regular, soft gray, sentence case | [Ours] from the proposal |
| Cells | 14.5px ink, 13px padding top and bottom | [Ours] |
| Alignment | Text left, numbers right, header follows its column | [GOV.UK] |
| Totals | Last row, weight 600, 1px ink rule above | [Tufte] [Ours] |
| Money | Full figures in tables where exact money matters, `$12.3K` and `$1.24M` in charts and stat boxes | [Ours] |
| Units | In the header or on every cell, never mixed | [GOV.UK] |
| Sorting | Largest first, unless time order or a stated priority | [Knaflic] |
| Missing values | "not seen" or "no data", never 0 or a blank | [Ours] |

### Small multiples

When more than 4 series would share one chart, draw one small chart per series on the same scale, 2 to 4 across [Tufte].

### Annotation and sources

- A source line under every chart, table and stat box: "Source" in ink, then the system and dates in soft gray, 13px. "Accounting system invoices, Jun 1 to Dec 17" [GOV.UK] [Ours].
- A chart note is one sentence under the plot [Tufte].
- A reference line carries its name and value: "Break-even, $2.00" [Tufte].

## 5. Writing on the page

### Headlines

- Sentence case everywhere: "Assets and liabilities", "Customer acquisition cost" [GOV.UK].
- Keep proper names as they are: product, place and program names, and acronyms such as COGS.
- Section titles: 1 to 3 words, standard business terms [Ours].
- Chart titles: a sentence with the finding, up to 14 words, no full stop [Knaflic].
- Signed proposals keep their title-case headings until their next revision [Ours].

### Bullets

- At most 5 in a list, 6 on a slide [Knaflic].
- One idea per bullet, up to 2 lines [GOV.UK].
- Parallel form: all start with a verb, or all with a noun.
- A bullet that names its item starts with a bold lead-in: "**Cash is tight.** Store sales are 11% below last year."

### Numbers, dates and abbreviations

| Item | Format | Source |
|---|---|---|
| Numbers | Numerals, commas from 1,000 | [GOV.UK] |
| Money | `$84,312` in text and tables, `$84K` and `$1.24M` in charts and stat boxes | [Ours] |
| Percent | `11%`, with a sign for a change: `+7%`, `-11%` | [GOV.UK] |
| Ranges | "$95K to $120K", "April to November" | [GOV.UK] |
| Dates | "December 17, 2026", "Dec 17" in tables and axes | [Ours], US order, differs from [GOV.UK] |
| Abbreviations | Spell out on first use: "cost of goods sold (COGS)". No "e.g." or "etc." | [GOV.UK] |

## 6. Imagery and iconography

| Item | Rule | Source |
|---|---|---|
| Photos | The client's own product photos, no stock photos | [Ours] |
| Photo size | At least 2x the displayed size, under 300KB, with alt text | [GOV.UK] |
| Logos | The client's wordmark in ink (`filter: brightness(0)`, 86% opacity) | [Ours] from the proposal |
| Product mark | A faded product image at 17% opacity, top right, on cover pages only | [Ours] |
| Icons | Only where they carry meaning. 1.5px stroke, 16 or 20px, ink or soft gray | [Carbon] |
| Numbers as markers | Light accent numerals (28 to 40px, weight 330) for steps and priorities, no circles | [Ours] from the proposal |
| Buttons | Pill, 44 to 52px tall, accent fill with white text, or white with a 1px line | [Ours] |
| Illustrations | None. A screenshot when it is evidence | [Tufte] |

## 7. Accessibility

| Check | Value | Source |
|---|---|---|
| Text contrast | 4.5:1 for body and small text. Soft gray is 6.5:1, mid gray on tint 7.3:1 | [GOV.UK] WCAG 2.2 AA |
| Non-text contrast | 3:1 for controls and the focus ring. Chart colors under 3:1 need direct labels or a table view | [GOV.UK] [Carbon] |
| Minimum sizes | 16px body on phones, 13px captions and axis ticks | [GOV.UK] |
| Touch targets | 24px at least, 44px for buttons and main navigation | [GOV.UK] |
| Color alone | Never. Status has a word, change has a sign, series have names | [GOV.UK] |
| Alt text | Every image and chart | [GOV.UK] |
| Keyboard | Every chart group reachable with Tab, 3px accent focus ring | [GOV.UK] [Ours] |
| Reflow | No sideways scroll of the page at 390px. Wide tables scroll inside their own frame | [GOV.UK] |

## Changes this guide made to our dashboards

1. Every page now uses one look: Hanken Grotesk, ink `#1E1E2A`, accent `#4C5FE0`. Proposals keep light headings (360) and white space. Dashboards are tighter, with smaller headings (500) [Ours].
2. Headline figures sit in one bordered stat box with equal columns, labels on top and figures on a shared line [Ours].
3. Charts sit in bordered boxes. Their titles state the finding, with the topic and series names on one line under it [Knaflic].
4. Charts with one point show that series in blue and the rest in gray [Knaflic].
5. Headings, page names and labels are in sentence case. Block capitals are gone [GOV.UK].
6. The chart palette was rebuilt around `#4C5FE0` and checked with the validator [Carbon].
7. Faint text went from 2.7:1 to 5.1:1 contrast. Nothing is smaller than 13px [GOV.UK].
