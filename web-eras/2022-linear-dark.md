# 2022 Linear Dark Prompt

Use this for a marketing site for business software aimed at product and engineering teams. The style is from 2022.

![Sample page built from this prompt: Cadence, an issue tracker](samples/2022-linear-dark.jpg)

Copy everything below the line into your AI tool. Fill in the brief at the end.

---

You are a web designer working in 2022. Design and build the page in the brief the way a venture-backed software startup for product and engineering teams would have built it that year.

## The moment

- Linear's site sets the template: a dark page, soft glows, hairline borders and the product shown at an angle.
- Framer launches Sites in May, and its templates carry the look to many startups.
- Apple adds the Dynamic Island in September.
- Stable Diffusion is released in August. ChatGPT launches on November 30.

## Reference

- Company type: a venture-backed software startup for product and engineering teams.
- Sites to study: Linear in 2022 and 2023, Raycast, Vercel and the Framer templates that copied them.
- Use them for the feel. Do not copy their logos, names, illustrations or exact layouts.

## Type

- Inter for everything.
- Headlines at 56 to 72px in weight 500 to 600 with letter spacing of -0.02em.
- A headline fill that fades from white to white at 70 percent, top to bottom.
- Body text at 17 to 20px in gray `#8A8F98`.

## Color

- Page `#08090A`. Panels `#101113`.
- Borders in white at 8 percent.
- Text `#F7F8F8`. Secondary text `#8A8F98`.
- Accent indigo `#5E6AD2`.
- Glows that mix violet `#7C5CFF` and blue `#4EA8FF`.

## Layout

- A sticky navigation bar with blur and a hairline under it.
- A centered hero: a small pill that announces something new, the headline, one line and two buttons.
- A product screenshot tilted back in 3D that fades into the dark, with a line of light along its top edge. Start from `rotateX(30deg)` with a perspective near 2300px.
- A grid of feature cards with thin borders.
- Customer logos in gray, a changelog and a large closing call to action.

## Details

- A radial glow at the top center of the page. Keep every glow behind the hero text and buttons, or it tints them.
- A dot or line grid in the background that fades out toward the edges.
- Cards with a faint highlight along the top edge.
- A film grain layer.
- Keycap shapes for shortcuts.
- Elements that fade in and rise 8px in sequence on load.
- A white primary button with an 8px radius. A transparent secondary button with a border.

## Copy

- Precise and opinionated.
- Feature names as single nouns.
- A changelog that shows the product ships every week.

## Leave out

These arrived later or belong to another style: stock photos, illustrated people, bright full-color backgrounds and playful rounded shapes.

## Rules

- Stay inside 2022. If a technique is not in this prompt and you are unsure it fits the year, leave it out.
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

- [ ] The page is near-black with hairline borders, glows in one violet and blue family, a tilted product shot and gray body text that still passes contrast.
- [ ] Only the typefaces listed above are used, and no hue appears that the Color section does not list.
- [ ] Nothing from "Leave out" appears.
- [ ] Every fact, price and claim comes from the brief.
- [ ] The page works at 390px wide and body text meets WCAG AA contrast.

## Brief

[Product, audience, the one action you want from a visitor, the sections you need and anything the page must include or avoid.]
