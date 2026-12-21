# 2024 Industrial Hardware Prompt

Use this for a product page for one gadget, styled like a control panel and a specification sheet. The style is from 2024.

![Sample page built from this prompt: TK-1, a field recorder](samples/2024-industrial-hardware.jpg)

Copy everything below the line into your AI tool. Fill in the brief at the end.

---

You are a web designer working in 2024. Design and build the page in the brief the way a consumer electronics startup that sells one gadget with visible buttons would have built it that year.

## The moment

- Rabbit shows the r1 at CES in January. Teenage Engineering designed it in bright orange.
- Nothing ships the Phone (2a) in March with dot-matrix type and a clear back.
- Teenage Engineering releases the EP-133 sampler in late 2023.
- Apple ships Vision Pro in February.

## Reference

- Company type: a consumer electronics startup that sells one gadget with visible buttons.
- Sites to study: Teenage Engineering, Nothing, the Rabbit r1 and Playdate, with Dieter Rams's work for Braun as the older source.
- Use them for the feel. Do not copy their logos, names, illustrations or exact layouts.

## Type

- A neutral grotesk for small labels. Use Inter or Helvetica.
- A monospace for specifications, such as IBM Plex Mono or JetBrains Mono.
- A dot-matrix face for large numerals. Use Doto or DotGothic16.
- Labels at 11 to 13px in capitals with wide spacing.

## Color

- Light gray `#E5E5E5` or off-white `#F2F2F0`, and black `#0F0F0F`.
- One loud orange `#FF4D00`.
- Signal red `#E5201D`, yellow `#FFC700` and blue `#1270B8` on the smallest parts only.

## Layout

- The product photographed straight on against flat gray. With no photo, draw it straight on in line and flat fills.
- A modular grid with visible hairlines, like a panel.
- The specification table near the top.
- Sections numbered 01, 02, 03.
- Navigation as small capital labels.
- A buy button shaped like a hardware key.

## Details

- Studio photos with flat light and hard edges. No lifestyle scenes.
- Exploded diagrams and line drawings with leader lines to part names.
- Controls shaped like knobs, faders and keycaps.
- Serial numbers, barcodes and registration marks as decoration.
- 1px hairlines and a radius of 0 to 2px on the page. The drawn product may have larger corners.
- A small indicator light. One is lit at rest. The others turn on when their control is hovered.

## Copy

- The voice of a specification sheet: nouns, numbers and units.
- Lowercase product names.
- Dry humor in one caption.

## Leave out

These arrived later or belong to another style: gradients, glows, lifestyle stock photos, serifs and soft rounded shapes.

## Rules

- Stay inside 2024. If a technique is not in this prompt and you are unsure it fits the year, leave it out.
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

- [ ] The product is shown straight on, the specification table is in the first two screens, and orange is the only large color.
- [ ] Only the typefaces listed above are used, and no hue appears that the Color section does not list.
- [ ] Nothing from "Leave out" appears.
- [ ] Every fact, price and claim comes from the brief.
- [ ] The page works at 390px wide and body text meets WCAG AA contrast.

## Brief

[Product, audience, the one action you want from a visitor, the sections you need and anything the page must include or avoid.]
