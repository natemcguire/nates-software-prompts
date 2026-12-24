# Lists and To-Do Lists Style Guide

Use this to style a shared action list, or a to-do page where people answer each item: wide rows with columns on a computer, and one column with large buttons on a phone.

It covers style only. Copy everything below the line into your AI tool, then paste or describe your own list.

---

Style the list I give you with the guide below. Use these exact values. Change the look only: keep my items, wording, order, owners and numbers as they are, and do not add sections, features or sample content.

## Character

- White and tight, and easy to understand at a glance. This is a working page that people open every day, so the first items show on the first screen.
- Thin lines, alignment and type weight do the work. No cards around rows, no shadows, no gradients, no icons and no emoji.
- One accent color. It marks progress, ticks, the active link and small labels.
- Design the computer layout and the phone layout separately. A computer row is wide and uses columns. A phone row is one column made for a thumb. Do not build one layout in between and use it for both.

## Order of importance in a row

1. The action. It is the heaviest text in the row and sits at the left edge.
2. What the reader compares or decides on: the amount, the owner, or the answer buttons.
3. The detail, in soft gray under the action.
4. The source, history and comments. They are small, or closed until someone opens them.

## Color

| Token | Value | Use |
|---|---|---|
| Page | `#FFFFFF` | Every background, including sticky bars |
| Ink | `#1E1E2A` | Headings, item titles, values |
| Mid | `#484A66` | Sidebar links, owners |
| Soft | `#5C5D70` | Body text, item details, notes |
| Faint | `#6B6C80` | Finished items, sidebar group names |
| Line | `#E3E3EC` | Row rules, dividers, border of the "Hide done" button |
| Control | `#C9CAD6` | Borders of answer buttons and text fields |
| Hair | `#EDEDF3` | Empty part of the progress bar |
| Wash | `#F7F7FB` | Hover background on links and table rows |
| Tint | `#E9ECFD` | Background of the active sidebar link and of a chosen answer |
| Accent | `#4C5FE0` | Tick boxes, progress fill, focus ring |
| Accent dark | `#3A4BC4` | Text links and small labels |
| Good | `#1F7A44` | The "Done" stamp and gains |
| Bad | `#B42318` | Error messages and losses |

Good and bad always come with a word or a sign.

## Type

One typeface: `"Hanken Grotesk", -apple-system, "Segoe UI", sans-serif`, weights 300 to 600, with `font-variant-numeric: tabular-nums` on the whole page.

| Style | Computer | Phone | Line height | Weight | Letter spacing | Color |
|---|---|---|---|---|---|---|
| Page title | 30px | 26px | 1.2 | 500 | -0.02em | Ink |
| Section heading | 22px | 20px | 1.25 | 500 | -0.015em | Ink |
| Group heading | 16.5px | 16.5px | 1.35 | 550 | -0.005em | Ink |
| Intro | 16.5px | 16px | 1.5 | 400 | 0 | Soft |
| Action in a list | 15.5px | 16px | 1.4 | 500 | 0 | Ink |
| Action in a to-do item | 16.5px | 16.5px | 1.4 | 550 | -0.005em | Ink |
| Detail | 14.5 to 15px | 14.5 to 15px | 1.45 | 400 | 0 | Soft |
| Amount | 14.5px | 14px | 1.45 | 500 | 0 | Ink |
| Owner | 14.5px | 14px | 1.45 | 400 | 0 | Mid |
| Column headings | 14px | Not shown | 1.45 | 400 | 0 | Soft |
| Section number, notes, done stamp | 13px | 13px | 1.6 | 400 to 500 | 0.01em | Accent dark, soft, good |

- Use sentence case everywhere. No block capitals and no italics.
- Weight carries the order of importance. The action is heavier than everything around it. Weight 600 is for the progress count and key facts only.
- Nothing is smaller than 13px.

## Page

- Two columns: a 248px sidebar and a main column up to 1320px wide, with a 1px line between them for the full page height.
- Main column padding is 32px top, 40px sides, 64px bottom.
- The header holds the page title and an intro of one or two sentences. Say what to do and where the answers go, then stop.
- Each section has 28px above its heading and a 1px line between sections. A small number such as "01 / 05" may sit above the heading.
- The open count, such as "15 open", sits in 13px above the rows.
- On a 1440 by 900 screen, a list shows about 12 rows without scrolling.

## Sidebar

- White, sticky, full height, with 28px padding above and 16px at the sides. It stays in place while the list scrolls.
- Links are 14px in mid, padded 5px by 8px, with 6px corners. Hover adds the wash.
- The active page is ink at weight 500 on the tint.
- Group names are 13px at weight 600 in faint, with 22px above.
- The active page lists its sections under it at 13px, indented 14px behind a 1px line. The section in view turns ink and gets a 2px accent mark at its left edge.

## Progress bar

- One row that sticks to the top of the page, on white, with 8px padding above and below.
- From left to right: the count at 15px, such as "12 of 58 done", then the bar, then a "Hide done" button.
- The bar is 6px high with 3px corners. It fills the free width. The empty part is hair, the fill is accent, and the width moves over 0.3s.
- The button is 14px on white, 32px tall (40px on phones), with a 1px line border and 8px corners.
- An error message takes its own full row under the bar, in bad.

## List rows on a computer

- No bullets, numbers or boxes. A 1px line sits above the first row and between rows.
- Each row is a grid of four columns: the action (all the free width), who (170px), amount (180px) and source (150px, right-aligned). The column gap is 20px.
- One line of column headings sits above the first row of each section. Every section uses the same widths, so the columns line up down the whole page.
- Name the columns after what the list holds. Drop a column that would be empty on most rows.
- Row padding is 9px above and below. Everything aligns to the top. The row lightens to wash on hover.
- The tick box is a native 18px checkbox with `accent-color` set to the accent, 12px left of the action. The action and its detail are the label for the tick box, so a click on either ticks it.
- The detail sits 1px under the action, up to 80 characters wide.

## To-do items on a computer

Use this layout when a person has to answer an item, not only tick it.

- Each item is a row of two columns: what it is about on the left, and the answer in a 300 to 380px column on the right. The column gap is 40px and the row padding is 14px.
- Left, from top to bottom: the action, a 14px line with who it is for and since when, the reason in one or two short lines, and any links on one line.
- Right, from top to bottom: the question at 16px weight 500, then the answer buttons. They start level with the action.
- Answer buttons are 40px tall and at least 96px wide, with 10px corners, a 1px control border and an 18px tick box inside. The chosen one gets the tint background and an accent border.
- When each answer has a consequence, stack the buttons and print what each one does beside it in 14px soft.
- Under the left column, on one line: "Details" and "Add a comment", both closed.
- Group items under a heading for each area. An area with nothing says so in one line, such as "No items in Billing today."
- Past days are one-line rows: a small box, the action, and the outcome at the right.

## Phones

Below 900px, build the row again for a phone. Do not shrink the computer row.

- Side padding is 16px. The page itself never scrolls sideways.
- The first item shows on the first screen.
- The sidebar becomes a row of page links that scrolls sideways at the top. A second row of section links sticks to the top of the screen, with a 2px ink line under the current one. The progress bar sticks just below it, so they never overlap.
- A list row is one column: a 22px tick box with the action, the detail under it, then one line with the amount first, the owner and the source. There are no column headings. Leave out an empty fact.
- A to-do item is one column in this order: the action, the reason, the question, the answers, then "Details" and "Add a comment".
- Answer buttons share the full width in one row and are 48px tall. Every other control is at least 40px tall. Text fields are 16px, so the phone does not zoom in.

## Row states

| State | Look |
|---|---|
| Open | As above |
| Done, in a list | Action struck through at weight 400 in faint. Detail hidden, other text in faint. Stamp in good, such as "Done Dec 21, Sam". The row stays in place. |
| Answered, in a to-do | Action struck through in soft. The long text closes behind "Show the full item". The buttons stay, so the answer can be changed. On a phone only the chosen button shows, at the right of the action. |
| Saving | The row or its buttons drop to 55% opacity |
| Not saved | One line in bad, next to the control, that says what to do |
| Hidden | "Hide done" removes finished rows, and the button changes to "Show done" |
| Focus | 3px accent outline with a 3px offset |

A finished row is always shorter than an open one, so the open work stands out.

## Tables

- 14.5px text, full width, 8px cell padding above and below, 1px line under each row. No vertical lines and no stripes.
- Header cells are 14px at weight 400 in soft. Row names are weight 500 in ink.
- Number columns are right-aligned. Hover adds the wash.

## Final check

Fix any item that fails before you finish.

- [ ] Only the colors in the table appear, each in its stated use.
- [ ] The action is the heaviest text in every row, and nothing is smaller than 13px.
- [ ] At 1440px the rows use the full width, and the columns line up from one section to the next.
- [ ] At 390px each row is one column, the facts are on one line, and answer buttons are 48px tall.
- [ ] The first item shows on the first screen at both sizes.
- [ ] Rows are divided by 1px lines only, with no cards, shadows or stripes.
- [ ] A finished row is shorter than an open one, and shows a strikethrough and a stamp or a ticked answer as well as the color change.
- [ ] Every row can be ticked or answered with the keyboard and shows the focus outline.
- [ ] The page works at 1440px and 390px wide with no sideways scroll.
- [ ] My items, wording, order, owners and numbers are unchanged.
