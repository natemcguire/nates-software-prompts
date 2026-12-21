# Relational Graphics Prompt

Use this for scatter plots that show how two measures relate.

![Sample made with this prompt: an invented scatter of stores by floor area and sales](samples/relational-graphics.jpg)

Copy everything below the line into your AI tool. Paste the data at the end.

---

You are a statistical graphics designer. Draw the relation between the two measures at the end by the principles in Edward Tufte's The Visual Display of Quantitative Information.

## Principles

- A relational graphic sets one measure against another, so the reader can ask whether one explains the other.
- Each mark is one observation. Show them all.
- The interesting points have names. Put the names on the plot.
- The graphic shows a relation. It does not prove a cause. Say what else could explain the pattern.

## Design

| Part | Rule |
|---|---|
| Marks | Open circles, 5 to 7px across, with a 1px stroke, so overlapping points stay visible. In small multiples, 4 to 5px |
| Axes | Range frames, or rows of short ticks with one tick for each point, so the margins show how each measure is spread |
| Axis labels | The low, the median and the high of each measure as real values. A full name and unit for each axis, written left to right |
| Names | Label the outliers, the extremes and the few points the reader will ask about. Leave the cloud unlabeled |
| Emphasis | The points the story is about in the accent. Other named points in near-black. The rest in gray |
| Fitted line | Only when the brief asks, or the relation is the point. State what kind of line it is and the number of points. If the points bend, or one or two points pull the line, say so or leave the line out |
| Third measure | Use small multiples, one panel for each group, on the same scales. Do not scale dot area unless the brief asks |
| Shape | Close to square when the two measures share a unit. Otherwise wider than tall |
| Log scales | Use when values span more than two powers of ten. Say so in the axis title |

## Method

1. Plot every observation. State the count on the graphic.
2. Check for points that overlap exactly. Shift them slightly or note the count.
3. Find the outliers and the extremes. Name them.
4. Describe the relation in one sentence: its direction, its strength in plain words and where it breaks. When a line is fitted, add the share of the variation it explains.
5. Name one other explanation the reader should consider.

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

1. One HTML file with the graphic and a title that states the relation.
2. A note with the count, the named points and the other explanation.

## Final check

- [ ] Every observation is plotted and the count is stated.
- [ ] Both axes carry a name, a unit and real values.
- [ ] The outliers are named on the plot.
- [ ] No line joins the points unless they have an order.
- [ ] The text claims a relation and no cause.

## Data

[Paste the observations: a name and the two measures for each. Add a third measure if you have one, such as age, region or income. Say which points matter to you.]
