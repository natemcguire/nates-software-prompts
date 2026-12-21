# The Visual Display of Quantitative Information

11 prompts that each make or check one kind of data graphic by the principles in Edward Tufte's book The Visual Display of Quantitative Information.

```
cd nates-software-prompts/visual-display
pbcopy < data-ink.md    # macOS: copies the prompt
```

## Samples

Each image is the output of that prompt for an invented data set. Click one to open its prompt.

| | | |
|---|---|---|
| [![Graphical Excellence](samples/graphical-excellence.jpg)](graphical-excellence.md)<br>[Graphical Excellence](graphical-excellence.md) | [![Graphical Integrity](samples/graphical-integrity.jpg)](graphical-integrity.md)<br>[Graphical Integrity](graphical-integrity.md) | [![Data-Ink](samples/data-ink.jpg)](data-ink.md)<br>[Data-Ink](data-ink.md) |
| [![Chart Critique](samples/chart-critique.jpg)](chart-critique.md)<br>[Chart Critique](chart-critique.md) | [![Time-Series](samples/time-series.jpg)](time-series.md)<br>[Time-Series](time-series.md) | [![Relational Graphics](samples/relational-graphics.jpg)](relational-graphics.md)<br>[Relational Graphics](relational-graphics.md) |
| [![Data Maps](samples/data-maps.jpg)](data-maps.md)<br>[Data Maps](data-maps.md) | [![Small Multiples](samples/small-multiples.jpg)](small-multiples.md)<br>[Small Multiples](small-multiples.md) | [![Tables](samples/tables.jpg)](tables.md)<br>[Tables](tables.md) |
| [![Words and Graphics](samples/words-and-graphics.jpg)](words-and-graphics.md)<br>[Words and Graphics](words-and-graphics.md) | [![Sparklines](samples/sparklines.jpg)](sparklines.md)<br>[Sparklines](sparklines.md) |  |

## Prompts

| File | Use it for | Source |
|---|---|---|
| [graphical-excellence.md](graphical-excellence.md) | Turning a data set into one graphic when you do not yet know what form it should take | Chapter 1, Graphical Excellence |
| [graphical-integrity.md](graphical-integrity.md) | Checking a chart for distortion and redrawing it so it tells the truth | Chapter 2, Graphical Integrity |
| [data-ink.md](data-ink.md) | Redesigning a cluttered chart by erasing the ink that carries no data | Chapters 4 to 7: data-ink, chartjunk, redesign and elements that do two jobs |
| [chart-critique.md](chart-critique.md) | Reviewing a chart, a slide or a dashboard screenshot and getting a ranked list of fixes | The whole book |
| [time-series.md](time-series.md) | Charts of one or more measures over time | Chapter 1 |
| [relational-graphics.md](relational-graphics.md) | Scatter plots that show how two measures relate | Chapter 1 |
| [data-maps.md](data-maps.md) | Showing a measure by place | Chapter 1, with the advice on gray shading from chapter 7 |
| [small-multiples.md](small-multiples.md) | Comparing many series, groups or periods in a grid of small matching charts | Chapter 8, Data Density and Small Multiples |
| [tables.md](tables.md) | Small sets of numbers where the exact values matter | Chapters 2 and 9 |
| [words-and-graphics.md](words-and-graphics.md) | Labeling a chart and placing it in text so a reader needs no key and no second look | Chapter 9, Aesthetics and Technique in Data Graphical Design |
| [sparklines.md](sparklines.md) | Word-sized trend graphics in sentences, tables and headline numbers | Beautiful Evidence (2006), a later book by the same author |

## Which one to use

| You have | Start with |
|---|---|
| Data and no idea what form it should take | `graphical-excellence.md` |
| A chart that looks wrong or oversells | `graphical-integrity.md` |
| A chart that is correct but cluttered | `data-ink.md` |
| A chart, slide or dashboard to review | `chart-critique.md` |
| Data and a form already chosen | The prompt for that form |

## Sample pages

`samples/` holds the page behind each image as one HTML file.

```
open samples/data-ink.html
node samples/shoot.mjs data-ink    # writes samples/data-ink.jpg
```

`shoot.mjs` needs macOS, Node 22 or later and Google Chrome. Set `CHROME_PATH` if Chrome is installed elsewhere.

## Notes

- The prompts restate the book's ideas as plain rules. They do not reproduce its text or its figures. Read the book for the reasoning and the examples.
- Three numbers are the book's own: a Lie Factor between 0.95 and 1.05, tables for about 20 numbers or fewer, and graphics about 50 percent wider than tall. Pixel sizes and hex colors are choices made for these prompts.
- Sparklines are not in this book. They come from Beautiful Evidence.
- The house style follows the open source Tufte CSS project: a cream page, near-black text and the ET Book typeface, which has an MIT license. The sample pages load ET Book from a public CDN.
- Every company, person and number in the samples is invented. The map sample uses real state names with invented numbers.
