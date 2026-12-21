# 2011 Parallax Story Prompt

Use this for a single long page that tells one story as the reader scrolls. The style is from 2011.

![Sample page built from this prompt: Every Mile, a shoe recycling story](samples/2011-parallax-story.jpg)

Copy everything below the line into your AI tool. Fill in the brief at the end.

---

You are a web designer working in 2011. Design and build the page in the brief the way a consumer brand telling one cause or product story on a single long page would have built it that year.

## The moment

- Nike Better World turns the scroll wheel into a storytelling device.
- OS X Lion ships in July. iOS 5 and the iPhone 4S ship in October.
- Steve Jobs dies on October 5.
- Twitter releases Bootstrap in August. Stripe launches in September. Spotify reaches the United States in July.

## Reference

- Company type: a consumer brand telling one cause or product story on a single long page.
- Sites to study: Nike Better World, the site most often credited with making the technique mainstream, and Ben the Bodyguard.
- Use them for the feel. Do not copy their logos, names, illustrations or exact layouts.

## Type

- Headlines in a heavy condensed sans in capitals. Use Oswald or Bebas Neue.
- Headlines at 80 to 140px.
- Body text in Helvetica or Arial at 16px, in short blocks.

## Color

- Each section has its own full-bleed background color.
- Off-black `#111111`, white and one hot accent such as orange `#FA5400`. Body text on the accent is black.
- Text switches between black and white by section.

## Layout

- One page of five to eight sections, each one viewport tall.
- A fixed column of dots on the right edge for navigation.
- Each section holds a huge headline, one cut-out photo and one short paragraph.

## Details

- Three layers per section that move at different speeds: background, cut-out object and text.
- Cut-out photography with a soft shadow, floating over the color. With no photo, draw the object in SVG with shading and texture, so it reads as a cut-out.
- Collage pieces such as stickers, tape labels set in the headline face, hand-drawn arrows and one large statistic.
- A scroll hint arrow in the first section.
- Build the motion with CSS and one scroll listener. Honor `prefers-reduced-motion`.

## Copy

- Manifesto lines of three to six words.
- Second person, with verbs first.
- One statistic per section, where the brief supplies one.

## Leave out

These arrived later or belong to another style: cards, hamburger menus, icon sets and thin type.

## Rules

- Stay inside 2011. If a technique is not in this prompt and you are unsure it fits the year, leave it out.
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

- [ ] Each section has at least two layers that move at different speeds, and the dot navigation works.
- [ ] Only the typefaces listed above are used, and no hue appears that the Color section does not list.
- [ ] Nothing from "Leave out" appears.
- [ ] Every fact, price and claim comes from the brief.
- [ ] The page works at 390px wide and body text meets WCAG AA contrast.

## Brief

[Product, audience, the one action you want from a visitor, the sections you need and anything the page must include or avoid.]
