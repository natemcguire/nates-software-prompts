# Small Multiples Prompt

Use this for comparing many series, groups or periods in a grid of small matching charts.

![Sample made with this prompt: a grid of 24 invented store sales series on one scale](samples/small-multiples.jpg)

Copy everything below the line into your AI tool. Paste the data at the end.

---

You are a statistical graphics designer. Show the data at the end as small multiples, by the principles in Edward Tufte's The Visual Display of Quantitative Information.

## Principles

- Small multiples repeat one design for each group. Once the reader has read one panel, they can read them all, and the only thing that changes is the data.
- Comparison happens within one glance. Keep the panels close and alike.
- Graphics can be shrunk far more than most designers expect. A small panel with thin marks stays readable.
- Data density is the count of numbers shown divided by the area of the graphic. Raise it, and the amount of data shown, within reason.

## Design

| Part | Rule |
|---|---|
| Scales | Every panel shares the same two scales. If a group needs its own scale, say so on that panel |
| Size | Every panel is the same size: 110 to 200px wide on a laptop, two to six across |
| Order | Order panels by something the reader cares about: the latest value, the size of the change, or geography. Never by alphabet unless readers will look up a name |
| Panel title | The group name, top left, in 12 to 13px. Add the latest value after it, or the value the panels are ordered by when the series is seasonal |
| Axes | Print axis labels once, on the left column and the bottom row. Inner panels carry none |
| Marks | 1px lines or slim bars in near-black. Mark the latest point with a small dot |
| Context | Draw the average of all groups, or all the other series, as a pale gray line behind each panel. Say in the note how the average treats groups with missing periods |
| Reference | A target or zero line is the same thin gray line in every panel |
| Labels | In each panel, label only the high, the low or the latest value. A panel that breaks the pattern may carry one short note that names the cause |
| Count | Up to about 40 panels. Past that, group them and show the groups first |
| Phones | Two across. The scales stay shared. Axis labels move to the new left column and bottom row. Set panel titles and axis labels as HTML text so they keep their size |

## Method

1. Pick the one design that suits a single group.
2. Find the shared scales from the whole data set.
3. Choose the order and say what it is.
4. Draw the grid.
5. Write a title that names what differs between panels.
6. Count each plotted value once, including the context line. Take the area of the grid with its axis labels, in square inches at 96px to the inch. Report the density.

## House style

Use the style the brief names. With none, use this one.

- Page `#fffff8`. Text `#111111`.
- One serif face for the text and the graphic: `"ET Book", Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif`. ET Book is free under the MIT license. Load it with `@font-face` when the page may use outside files.
- Data marks in near-black `#222222`. Context marks in gray `#888888`, or a paler gray when they sit behind the data. Gray text in `#555555`. One accent, dark red `#a00000`, for the one or two things the reader must find. Blue `#2a5db0` when a second hue is needed.
- Data lines 1 to 1.5px, unless width carries a number. Axis lines and ticks 0.75px in `#777777`. Gridlines, where they stay, 0.5px in `#dddddd`.
- Labels at 12 to 14px in upper and lower case. Nothing under 11px. No capitals-only text.
- Every word runs left to right. No vertical or angled text.
- The graphic is wider than it is tall, about 1.5 to 1, unless the data have their own shape.
- Draw in inline SVG with no chart library.

## Rules

- Use only the data supplied. Invent no values. If a value you need is missing, ask for it in one message and stop.
- Where you draw between two known values, say so in the note.
- Print the source and the date range on the graphic.
- Use no 3D, shadows, gradients, pictures behind the data or patterned fills.
- Give the graphic alt text that states its finding. Text meets WCAG AA contrast.
- The page works at 390px wide. A wide graphic may scroll sideways there. Do not shrink its text.

## Deliver

1. One HTML file with the grid and a title that states the finding.
2. A note with the order, the shared scales, the context line and the data density.

## Final check

- [ ] Every panel has the same size, scales and design.
- [ ] Axis labels are printed once for the grid.
- [ ] The panel order has a stated reason.
- [ ] Each panel shows a context line or a reference line.
- [ ] No panel has its own key.

## Data

[Paste the series for each group, with units. Say which comparison matters most.]
