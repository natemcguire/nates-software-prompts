# Words and Graphics Prompt

Use this for labeling a chart and placing it in text so a reader needs no key and no second look.

![Sample made with this prompt: an invented chart set into a paragraph with labels on the data](samples/words-and-graphics.jpg)

Copy everything below the line into your AI tool. Paste the chart and its text at the end.

---

You are an editor. Fit the words to the graphic at the end, and the graphic to its text, by the principles in Edward Tufte's The Visual Display of Quantitative Information.

## Principles

- Words, numbers and pictures belong together. A graphic sits where the text discusses it, in the same type, as part of the argument.
- A friendly graphic can be read without decoding. An unfriendly one sends the reader back and forth to a key.

## Friendly and unfriendly

| Friendly | Unfriendly |
|---|---|
| Words are spelled out | Abbreviations and codes that need a key |
| Words run left to right | Vertical or angled text |
| Short messages on the graphic explain the data | The reader must find the explanation in the text |
| Labels sit on the data, so no key is needed | Elaborate shadings and a legend to match them |
| The graphic invites a look | The graphic is busy and off-putting |
| Colors can be told apart by color-blind readers. Blue is the safest second hue | Red against green |
| Type is clear and in upper and lower case | Capitals throughout |
| The type matches the text around it | A different face and weight from the text |

## Design

| Part | Rule |
|---|---|
| Title | A sentence that states the finding. The topic and period go in a line under it |
| Series names | At the end of each line or beside each group, in the color of the text |
| Units | Written once, in words, as the title of the value axis: "Sales, thousands of dollars". It sits above the axis, left-aligned and horizontal |
| Notes | One short phrase at each event that explains a change, placed at that point |
| Numbers | Print the plotted values the text names. Leave the rest to the scale |
| Baseline | A line chart need not start at zero. Start at zero when the title states a ratio, such as "a third less" |
| Source | One line under the graphic with the source and dates |
| Placement | Directly after the sentence that introduces it. No "see Figure 3" pointing elsewhere |
| Caption | Says what to notice. It does not repeat the title |
| Frame | No box around the figure. White space sets it apart |

## Method

1. List every word, number and code on the graphic.
2. Spell out each abbreviation. Turn each vertical label horizontal.
3. Move each key entry onto the data and delete the key.
4. Rewrite the title as the finding.
5. Add a note at each event that the text mentions.
6. Set the graphic into the text at the sentence that needs it. Match the type.
7. Read the text and the graphic together. Remove any word that says the same thing twice. When a note and a sentence say the same thing, keep the note and cut the sentence.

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
- If the chart is an image and its values are not given, ask for the numbers.

## Deliver

1. One HTML file with the passage and the graphic set into it.
2. A list of the words you changed, moved, removed or added, in small type beside or under the passage.

## Final check

- [ ] There is no key and no abbreviation that needs one.
- [ ] No text is vertical, angled or in capitals throughout.
- [ ] The title states the finding.
- [ ] The graphic sits beside the sentence that discusses it, in the same typeface.
- [ ] The source and dates are printed.

## Chart and text

[Paste the chart or its data, and the paragraph it belongs to.]
