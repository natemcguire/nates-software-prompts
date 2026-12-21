# 2025 Liquid Glass Prompt

Use this for an app page with floating glass controls over full-bleed content. The style is from 2025.

![Sample page built from this prompt: Tidepool, a weather app](samples/2025-liquid-glass.jpg)

Copy everything below the line into your AI tool. Fill in the brief at the end.

---

You are a web designer working in 2025. Design and build the page in the brief the way a consumer app or device maker that builds for Apple's platforms would have built it that year.

## The moment

- Apple presents Liquid Glass at WWDC on June 9. It runs across iOS 26, macOS Tahoe and the other systems.
- The material bends and reflects what is behind it and reacts to movement. It follows from visionOS.
- Reviewers argue about legibility through the summer. iOS 26 ships in September.
- In 2026, iOS 27 keeps the material and adds a control for its transparency.

## Reference

- Company type: a consumer app or device maker that builds for Apple's platforms.
- Sites to study: Apple's iOS 26 and macOS Tahoe pages, and the apps updated for them.
- Use them for the feel. Do not copy their logos, names, illustrations or exact layouts.

## Type

- SF Pro through the system stack. Inter is the stand-in.
- Headlines at 48 to 64px in weight 700.
- Labels on glass at 15 to 17px in weight 600.

## Color

- Color comes from the content: a vivid photo, wallpaper or gradient behind the glass.
- Glass takes its tint from what is under it.
- Text on glass is white or near-black, chosen for contrast.
- One system tint, blue `#007AFF`, for active controls.

## Layout

- Content runs edge to edge.
- Controls float above it in glass capsules.
- A floating tab bar at the bottom center that shrinks when the page scrolls.
- Toolbar buttons grouped in small glass clusters.
- A hero with a device, a colorful wallpaper and translucent icons.

## Details

- Glass panels that carry text: `backdrop-filter: blur(16px) saturate(180%)` with a white fill at 10 to 20 percent.
- Small lens elements such as capsules and round buttons: about 2px of blur, so the edge bending stays visible.
- A bright 1px inner edge along the top and left, and a faint dark edge along the bottom.
- Edge bending with an SVG displacement filter where the browser supports it. Keep the displacement under 25px. Plain blur elsewhere.
- A highlight that moves with the pointer.
- Capsule shapes. Nested corners are concentric: the inner radius is the outer radius minus the padding.
- Controls that merge and split like drops when they change.
- A solid fallback for `prefers-reduced-transparency`, and a dim layer under every glass element that carries text or icons.

## Copy

- Short and concrete.
- Present tense.
- Feature names as plain nouns.

## Leave out

These arrived later or belong to another style: opaque flat bars, hard borders, heavy drop shadows and thick black outlines.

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

- [ ] Controls float in glass capsules over full-bleed content, text on glass passes contrast, and reduced transparency gives solid panels.
- [ ] Only the typefaces listed above are used, and no hue appears that the Color section does not list.
- [ ] Nothing from "Leave out" appears.
- [ ] Every fact, price and claim comes from the brief.
- [ ] The page works at 390px wide and body text meets WCAG AA contrast.

## Brief

[Product, audience, the one action you want from a visitor, the sections you need and anything the page must include or avoid.]
