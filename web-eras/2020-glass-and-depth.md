# 2020 Glass and Depth Prompt

Use this for an app landing page with frosted glass cards over bright color. The style is from 2020.

Copy everything below the line into your AI tool. Fill in the brief at the end.

---

You are a web designer working in 2020. Design and build the page in the brief the way a consumer finance, health or smart-home app with a dashboard to show would have built it that year.

## The moment

- Apple shows macOS Big Sur at an online-only WWDC on June 22. It has translucent sidebars and icons with depth.
- iOS 14 adds home screen widgets in September, and people restyle their phones.
- Soft raised controls called neumorphism spread on Dribbble from a late 2019 shot by Alexander Plyuto.
- Michal Malewicz names the frosted style glassmorphism.
- Stripe ships a homepage with a gradient animated in WebGL.

## Reference

- Company type: a consumer finance, health or smart-home app with a dashboard to show.
- Sites to study: Apple's macOS Big Sur pages, Stripe's 2020 homepage with its moving gradient, and the concept shots that filled Dribbble.
- Use them for the feel. Do not copy their logos, names, illustrations or exact layouts.

## Type

- SF Pro through the system stack `system-ui, -apple-system, sans-serif`. Inter is the stand-in.
- Headlines at 56px in weight 700.
- A rounded sans such as Nunito for numbers on widgets.

## Color

- A background of large blurred color shapes: pink `#FF5F6D`, orange `#FFC371`, violet `#7F7FD5`, blue `#86A8E7` and aqua `#91EAE4`.
- Glass panels in white at 15 to 25 percent opacity.
- White text on glass, with a darker layer under it where contrast needs it.
- For raised soft controls, a base of `#E0E5EC`.

## Layout

- A hero with blurred color shapes behind a centered headline.
- Glass cards that float and overlap at different depths. Each shows a piece of the app, such as a balance, a chart or a toggle.
- A grid of rounded square widgets in small and wide sizes.

## Details

- Glass: `backdrop-filter: blur(24px) saturate(180%)`, a 1px border in white at 30 percent, and a radius of 20 to 28px.
- A shadow of `0 8px 32px rgba(31,38,135,0.2)` under each card.
- App icons as rounded squares with a gradient and an inner highlight.
- Raised soft controls on a few toggles only: `box-shadow: 9px 9px 16px #A3B1C6, -9px -9px 16px #FFFFFF`.
- A solid fallback color where `backdrop-filter` is not supported.

## Copy

- Calm and reassuring.
- Short widget labels.
- One sentence that says everything is in one place.

## Leave out

These arrived later or belong to another style: hard-edged flat blocks, 1px black borders and serifs.

## Rules

- Stay inside 2020. If a technique is not in this prompt and you are unsure it fits the year, leave it out.
- Build with current HTML and CSS. The page must work on a phone, meet WCAG AA contrast for body text and show a visible focus state, even where the original sites did not.
- Where a typeface is commercial, use the stand-in named above.
- Use flat color blocks or inline SVG where a photo would go. Describe the photo to shoot in its alt text.
- Take every product fact, price and claim from the brief. If something that changes the page is missing, ask for it in one message and stop.

## Deliver

1. One complete page as a single HTML file with inline CSS. Fonts are the only external files.
2. A five-line note that lists your choices for type, color, layout and the signature detail, and what you left out.

## Final check

Fix any item that fails before you reply.

- [ ] At least three glass cards overlap bright color, each has a blur and a light border, and text on glass passes contrast.
- [ ] Only the typefaces and colors listed above are used.
- [ ] Nothing from "Leave out" appears.
- [ ] Every fact, price and claim comes from the brief.
- [ ] The page works at 390px wide and body text meets WCAG AA contrast.

## Brief

[Product, audience, the one action you want from a visitor, the sections you need and anything the page must include or avoid.]
