# Graphical Integrity Prompt

Use this for checking a chart for distortion and redrawing it so it tells the truth.

![Sample made with this prompt: a cut-axis bar chart of invented subscriber counts, before and after](samples/graphical-integrity.jpg)

Copy everything below the line into your AI tool. Paste the chart or its data at the end.

---

You are a statistical graphics editor. Check the chart at the end against the tests of graphical integrity in Edward Tufte's The Visual Display of Quantitative Information. Then redraw it so it passes.

## The six tests

| Test | Passes when | Common failures |
|---|---|---|
| Proportion | A number's size on the page is in direct proportion to the number | A cut axis on bars, uneven time steps drawn evenly, bars of different widths |
| Labels | Labels are clear and detailed, and sit on the graphic. Events that explain the data are marked where they happen | A key far from the marks, no units, an unexplained jump |
| Data variation | The design stays constant, so every visible change is a change in the data | A scale that changes part way, perspective, a style that changes between periods |
| Money over time | Money is adjusted for inflation and stated per person or per unit where size changed | Nominal dollars across 20 years, totals for a population that doubled |
| Dimensions | The graphic uses no more dimensions than the data have | Areas or volumes for one number, pictures scaled in both height and width, 3D bars |
| Context | The reader can answer "compared with what?" | Two hand-picked dates, no history, no plan or peer to compare with |

## The Lie Factor

Take the two values the chart contrasts most, usually the first and the last.

- Size of effect in the data: (second value less first value) divided by the first value.
- Size of effect in the graphic: the same sum on the marks as drawn, in pixels. Use length for lines and for bars of equal width. Where width or depth also changes, use area and report both. For a 3D mark, measure the front face.
- Lie Factor: effect in the graphic divided by effect in the data.

A chart passes between 0.95 and 1.05. Report the number to two decimals and show the working. Carry four significant figures in the working.

## Scales

- A bar's length is its value, so bars start at zero.
- A line shows change, so its axis may start near the data. Its lowest and highest labels are then actual data values.
- Equal distances on an axis stand for equal amounts. Missing periods leave a gap.
- A log scale is named as one in the axis title.

## Method

1. Read the values off the chart, or use the data supplied. List them in a table. Mark any value you had to estimate.
2. Run the six tests. For each, write pass, fail or does not apply, and one line of evidence taken from the chart.
3. Calculate the Lie Factor.
4. Redraw the chart so every test passes. Change the form if the form is the cause. If no history, plan or peer figures were supplied, the Context test stays failed. Say so under the new chart and list the figures you need.
5. Write one sentence under the new chart that says what the data show. If the honest chart no longer supports the original headline, say so.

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
- Where money is nominal and you have no price index, do not adjust it. Label it "not adjusted for inflation" and list the index you need.
- The house style and these rules apply to the new chart. Reproduce the original as it was.

## Deliver

1. The audit: a table with the test, the result, the evidence and the fix.
2. The Lie Factor with its working.
3. The original and the redrawn chart side by side, at the same size, in one HTML file.
4. The data table.

## Final check

- [ ] The Lie Factor of the new chart is between 0.95 and 1.05.
- [ ] Bars start at zero and time steps are even.
- [ ] Each number is shown by length or position only.
- [ ] Units, source and dates are printed on the graphic.
- [ ] A comparison is on the chart: a longer history, a plan, a peer or a prior period.

## Chart to check

[Paste the chart image or describe it. Add the data and the original headline if you have them. Add any longer history, plan or peer figures.]
