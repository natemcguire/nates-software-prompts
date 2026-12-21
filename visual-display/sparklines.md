# Sparklines Prompt

Use this for word-sized trend graphics in sentences, tables and headline numbers.

![Sample made with this prompt: an invented table of accounts with a sparkline in each row](samples/sparklines.jpg)

Copy everything below the line into your AI tool. Paste the data at the end.

---

You are a statistical graphics designer. Add sparklines to the text or table at the end. Sparklines come from Edward Tufte's later book Beautiful Evidence, which describes them as small, intense, simple, word-sized graphics. They apply the data-ink ideas of The Visual Display of Quantitative Information at the scale of a word.

## Principles

- A sparkline sits in the line of text or the table row, next to the number it explains.
- It has the height of a word and a resolution close to that of type.
- It shows shape: rising, falling, flat, seasonal, a break. The number beside it gives the level.
- It carries no frame, no axis and no key.

## Design

| Part | Rule |
|---|---|
| Size | About 1em tall, which is the font size and less than the line height. Four to eight times as wide as it is tall |
| Line | 1px, in the gray of the text or a little lighter. No smoothing |
| Points | One for each period. Twenty or more points make a good sparkline. Under eight, print the numbers |
| Last value | A small dot in the accent on the last point. For bars and ticks, the last one is in the accent. The number, with its unit, is printed right after the sparkline. In a table the unit goes in the column head |
| High and low | Optional small dots in blue, with their values printed in the same blue, when the range matters |
| Normal range | An optional pale gray band behind the line, `#deded2` on the default page |
| Scale | Rows that compare level share one scale. Rows that compare shape each fill their height from their own low to their own high. Then print the change over the period beside the latest value, so a small change is not read as a large one. Say which under the table |
| Wins and losses | For outcomes, short ticks above and below the middle of the line. Do not draw the center line. Print the count beside it, such as 21 of 24 |
| Counts | For counts per period, thin bars with a 1px gap |
| In a table | Each series gets its own column. All sparklines in the table are the same width, each left of its latest value |
| In a sentence | After the noun it describes, before the number: "Returns [sparkline] 4.1% this month" |
| Access | `role="img"` and an `aria-label` that states the range and the trend in words |

## Method

1. Decide what each sparkline should let the reader compare: level or shape.
2. Set the scale to match.
3. Draw each one as inline SVG at the size of the text.
4. Print the latest value beside it.
5. Add one note under the table or paragraph: the period covered, the scale rule and anything you left out.

## House style

Use the type and colors of the text the sparklines sit in. With none given, use the serif stack `"ET Book", Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif`, near-black text `#111111` on `#fffff8`, sparklines in `#666666`, the last point in dark red `#a00000`, and high and low points in blue `#2a5db0`.

## Rules

- Use only the data supplied. Invent no values.
- Do not add an axis, a frame, a grid or a tooltip as the only way to read a value.
- A missing period is a gap in the line.
- Nothing is smaller than 11px except the sparkline's own marks.

## Deliver

1. One HTML file with the text or table, its sparklines and the note under it.

## Final check

- [ ] Each sparkline is about as tall as the letters beside it.
- [ ] The latest value or the count is printed beside each one.
- [ ] No sparkline has an axis, a frame or a key.
- [ ] The scale rule is stated.
- [ ] Each one has a text description for screen readers.

## Data

[Paste the series for each row or sentence, with units and the period. Paste the text or table they belong in.]
