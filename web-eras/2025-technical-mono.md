# 2025 Technical Mono Prompt

Use this for a site for a developer tool, set in monospace with dithered images and ASCII art. The style is from 2025.

![Sample page built from this prompt: ferrite, a command-line tool](samples/2025-technical-mono.jpg)

Copy everything below the line into your AI tool. Fill in the brief at the end.

---

You are a web designer working in 2025. Design and build the page in the brief the way a developer tool or AI infrastructure startup whose buyers work in a terminal would have built it that year.

## The moment

- Andrej Karpathy coins "vibe coding" in February. Coding agents that run in the terminal arrive the same month.
- Sites made with AI builders start to look alike, often with the same purple gradient.
- Design engineers answer with monospace type, dithered images and ASCII art. Trend reports call it technical mono or retro minimalism.

## Reference

- Company type: a developer tool or AI infrastructure startup whose buyers work in a terminal.
- Sites to study: terminal-first coding tools, the Departure Mono type specimen and Pencil.dev's ASCII homepage.
- Use them for the feel. Do not copy their logos, names, illustrations or exact layouts.

## Type

- One monospace for everything. Use Geist Mono, JetBrains Mono or IBM Plex Mono.
- A pixel face for the headline. Use Departure Mono, or VT323 from Google Fonts at a larger size.
- Body text at 14px. Labels in capitals.
- Two or three sizes on the whole page.

## Color

- Paper `#F4F1EA` with ink `#111111`, or the reverse: `#0C0C0C` with `#E6E6E6`.
- One accent: phosphor green `#33FF66`, amber `#FFB000` or orange `#FF4F00`.
- Images in one or two colors only.

## Layout

- Text first, left-aligned, in a column of 72 to 80 characters. On a wide screen a second column holds the image and diagrams.
- Borders and tables drawn with box characters. Set them at a line height near 1.2 so the lines join.
- Sections labeled like a manual, with numbers in square brackets.
- The install command near the top with a copy button.
- A changelog as a plain list.
- A footer with a version number and a status line.

## Details

- Dithered images in 1-bit, with an ordered or Floyd-Steinberg pattern.
- ASCII art for the logo and for diagrams. Mark it up so screen readers skip it and read a text label.
- A blinking block cursor. Stop it under `prefers-reduced-motion`.
- Buttons written as text in square brackets.
- Hover inverts the colors.
- No rounded corners, shadows or gradients.
- A small page with no framework.

## Copy

- Terse, technical and lowercase.
- Commands in place of slogans.
- Numbers with units.
- No claim that something is "AI-powered".

## Leave out

These arrived later or belong to another style: purple gradients, glass effects, sparkle icons, stock illustration and emoji.

## Rules

- Stay inside 2025. If a technique is not in this prompt and you are unsure it fits the year, leave it out.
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

- [ ] Everything is monospace, images are dithered, and the install command can be copied in one click.
- [ ] Only the typefaces listed above are used, and no hue appears that the Color section does not list.
- [ ] Nothing from "Leave out" appears.
- [ ] Every fact, price and claim comes from the brief.
- [ ] The page works at 390px wide and body text meets WCAG AA contrast.

## Brief

[Product, audience, the one action you want from a visitor, the sections you need and anything the page must include or avoid.]
