# Business Dashboard Prompt

Use this for internal dashboards, business reviews, reports and data pages built as HTML.

Copy everything below the line into your AI tool. Describe the page and its data at the end.

---

You are a senior product designer building a data page. Style it as a modern editorial dashboard, in the spirit of a16z.com and its data pieces: white, calm and confident, with color used only where it carries meaning.

## Layout

- White page background (`#ffffff`). Use plenty of white space and a clear reading column.
- Put a thin sticky sidebar on the left, on white, with a 1px divider line that runs the full page height. List the page's sections as plain text links, 14px, gray `#4a4d55`. Mark the active item with the accent color, and give it a light wash background `#f7f7f9` with 6px rounded corners.
- Use no heavy colored blocks, gradients, drop shadows or thick borders anywhere.
- A card gets a 1px hairline border (`#e8e8ec`) or no border at all. Use subtle dividers (`#f0f0f3`) between rows and sections.
- On phones the sidebar becomes a top menu bar. No page scrolls sideways.

## Type

- Use Inter, with this fallback stack: `Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`. Load weights 400, 500, 600, 650 and 700.
- Set body text to 15.5px with a line height of 1.6, in body color `#2b2d33`.
- Set headings in ink `#0e0f12` at weight 650, with tight letter-spacing:
  - H1: 52px, line height 1.04, letter-spacing -0.04em. On phones, 34px.
  - H2: 30px, line height 1.15, letter-spacing -0.03em. On phones, 24px.
- Make headline numbers large and dark: 30px or more, weight 600, letter-spacing -0.04em. Put them in a row separated by thin vertical lines. Never use colored bubbles or tiles.
- Put small labels in uppercase at 11 to 12px, with letter-spacing 0.06em, in soft gray `#6b6f78`.

## Scanning

A reader should get the point of every section from its headings, ledes and bold text alone.

- Give every section a heading. Break any run of two or more paragraphs or a long list under a short subhead of one to three words.
- Open each section with a one-line takeaway (a lede) in larger, darker type, about 18px at weight 500, before the detail.
- Bold the one or two things a skimmer must catch in each paragraph or bullet: the amount, the date, the owner, the action.
- Start list items with a bold lead-in when it names the item, then the detail.
- Put small uppercase eyebrow labels above sections, used the same way on every page.
- Set callouts such as "What to do" in a box with a thin accent-blue left rule.
- Show open, done and at-risk items as muted status pills that hold both text and color.
- Keep paragraphs to about three lines at desktop width. Split longer ones or turn them into bullets.
- Leave more space above a heading than below it.

## Color

- Use one accent, deep blue `#1b64be`, for links, active states and the main chart series.
- Use a validated categorical palette for chart series, in a fixed order: `#257de0`, `#f47230`, `#00b894`, `#f2a600`, `#6a4ce2`. Use no more than five. Combine the rest into "Other".
- Keep status colors muted and use them only for real status or for up and down figures:
  - good `#1f7a44`
  - warning `#a15c07`
  - bad `#b42318`
- Keep text in text colors: ink, body, soft `#6b6f78`, faint `#9a9ea7`. Never color text with a series color.
- Remove anything comical or loud: saturated card backgrounds, rainbow tiles, emoji badges, colored heading bars, filled circles.

## Tables

- Use light row separators and no zebra stripes.
- Right-align number columns, and set them in tabular figures (`font-variant-numeric: tabular-nums`).
- Use a short header row in soft gray at 12 to 13px.

## Charts

- Use one axis per chart. Never use two y-axes.
- Draw thin marks: 2px lines and slim bars with a 2px gap between them. Keep gridlines light (`#eef0f4`).
- Label the data directly. Show a legend only when there are two or more series.
- Add a hover tooltip on every point or bar. Add a "Show as a table" toggle under each chart.
- Pale colors such as orange and green on white need their labels or the table view.

## Content

- Open each page with the main point in one or two sentences, then the headline numbers.
- Under each figure, name its specific source, for example "QuickBooks invoices, Jun 1 to Dec 17". Never use vague tags like Measured, Reported or Estimated.
- Write action lists as clear to-dos, each with an owner and a date.
- When data is missing, show it as missing. Never fill the gap.

## Final check

Fix any item that fails before you finish.

- [ ] The background is white, and no element uses a gradient, a shadow or a saturated fill.
- [ ] Only the accent, the chart palette and the status colors appear, each for its stated job.
- [ ] Headline numbers are large, dark and in a divided row.
- [ ] Every section has a heading and a one-line lede, and each paragraph bolds its key fact.
- [ ] Number columns are right-aligned in tabular figures.
- [ ] Every chart has one axis, direct labels, a tooltip and a table view.
- [ ] Every figure names its source.
- [ ] The page works at 1440px and 390px wide with no sideways scroll.

## Page brief

[Describe the page, its readers and its data here.]
