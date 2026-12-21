# 2023 Bento Grid Prompt

Use this for a feature summary that fits many features into one grid of tiles. The style is from 2023.

![Sample page built from this prompt: Aura Buds 2, wireless earbuds](samples/2023-bento-grid.jpg)

Copy everything below the line into your AI tool. Fill in the brief at the end.

---

You are a web designer working in 2023. Design and build the page in the brief the way a consumer hardware or app company that sums up many features on one screen would have built it that year.

## The moment

- Apple's keynote summary slides, a grid of rounded tiles with one feature each, are widely credited as the source. Some trace the idea to Microsoft's Metro tiles.
- Apple announces Vision Pro at WWDC on June 5.
- CSS subgrid reaches every major browser in September.
- The shadcn/ui component set spreads across new apps.

## Reference

- Company type: a consumer hardware or app company that sums up many features on one screen.
- Sites to study: Apple's product pages and keynote summary slides, bento.me and the feature sections of many software sites.
- Use them for the feel. Do not copy their logos, names, illustrations or exact layouts.

## Type

- SF Pro through the system stack. Inter is the stand-in.
- Section headline at 48 to 64px in weight 600 with tight spacing.
- Inside tiles, a title at 21 to 28px or one large figure at 64 to 96px, and a caption at 14 to 17px.

## Color

- Light version: page `#F5F5F7`, tiles `#FFFFFF`, text `#1D1D1F`, secondary text `#6E6E73` and link blue `#0066CC`.
- Dark version: page `#000000`, tiles `#1D1D1F`, text `#F5F5F7`, secondary text `#A1A1A6` and link blue `#2997FF`.
- One tile may carry a gradient on its key figure.

## Layout

- A 12-column CSS grid with 12 to 20px gaps.
- Tiles that span one or two columns and one or two rows.
- One larger hero tile.
- Each tile holds one feature: a visual and a short phrase.
- The whole grid fits about one desktop screen and stacks to one column on a phone.
- No more than nine tiles.

## Details

- A radius of 24 to 32px, the same on every tile.
- A product image that is cropped by the edge of its tile.
- A big statistic or icon as the visual where there is no image.
- No borders and little or no shadow.
- Tiles scale to 1.02 on hover.
- A short looping animation inside one or two tiles.

## Copy

- Fragments and specifications.
- One line per tile. Widen a tile before you let its title wrap.
- Numbers with units.

## Leave out

These arrived later or belong to another style: long paragraphs, mixed corner radii, carousels and more than nine tiles.

## Rules

- Stay inside 2023. If a technique is not in this prompt and you are unsure it fits the year, leave it out.
- Build with current HTML and CSS. The page must work on a phone, meet WCAG AA contrast for body text and show a visible focus state, even where the original sites did not.
- Where a typeface is commercial, use the stand-in named above.
- Add no new hue. White, one dark text color and tints or shades of the listed colors are allowed for text, borders and shading, unless the Color section rules them out.
- Where a listed color fails contrast behind body text, darken the background or change the text color until it passes.
- Where a photo would go and the brief supplies none, draw the scene in inline SVG in the style of the year. Describe the photo to shoot in its alt text.
- Take every product fact, price and claim from the brief. If something that changes the page is missing, ask for it in one message and stop.
- Leave out any section that needs numbers the brief does not give.

## Deliver

1. One complete page as a single HTML file with inline CSS. Fonts are the only external files.
2. A five-line note that lists your choices for type, color, layout and the signature detail, and what you left out.

## Final check

Fix any item that fails before you reply.

- [ ] Each tile holds one feature in one line, all radii match, and the grid stacks cleanly at 390px.
- [ ] Only the typefaces listed above are used, and no hue appears that the Color section does not list.
- [ ] Nothing from "Leave out" appears.
- [ ] Every fact, price and claim comes from the brief.
- [ ] The page works at 390px wide and body text meets WCAG AA contrast.

## Brief

[Product, audience, the one action you want from a visitor, the sections you need and anything the page must include or avoid.]
