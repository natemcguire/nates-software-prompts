# Visual Style Guide Prompt

Use this to create a style guide for text styles, color, layout and charts across business documents, decks, reports, dashboards and creative work.

Copy everything below the line into your AI tool. Replace the three bracketed parts in the first paragraph.

---

Create a visual style guide for [company/project], used for business documents, decks, reports, dashboards, and creative work. Audience: [who reads our materials]. Tone: [e.g. plain, confident, technical].

Base the guide on these references and cite which one each rule comes from:
- Edward Tufte, The Visual Display of Quantitative Information (data-ink, chartjunk, small multiples)
- Cole Nussbaumer Knaflic, Storytelling with Data (chart choice, decluttering, focus with color)
- IBM Carbon Design System (type scale, spacing tokens, data visualization palettes)
- GOV.UK Design System (plain language, accessibility, hierarchy)

Cover these sections, each with specific values and a short do/don't example:

1. Typography
   - Typefaces for headings, body, data/numbers, and code, with fallbacks
   - Type scale (sizes, weights, line heights) for H1-H4, body, captions, footnotes
   - Rules for bold, italic, caps, and underline: when each is allowed
   - Numerals: tabular vs proportional, alignment in tables

2. Color
   - Primary, neutral, and accent palette with hex values
   - Semantic colors (positive, negative, warning, neutral)
   - Data palettes: categorical (max 6-8), sequential, diverging
   - Contrast requirements (WCAG AA minimum) and color-blind safe checks

3. Layout and hierarchy
   - Grid, margins, spacing scale
   - How to signal importance (size, weight, position) instead of decoration
   - Two densities, each with its own type sizes, spacing and page width: tight for dashboards people open every day, and more padding and white space for proposals and decks. Nothing in between
   - Computer and phone as two layouts: wide rows with columns on a computer, one column with large touch targets on a phone
   - Lists and to-do lists: what goes in each column, the order of importance in a row, and how open and finished items differ
   - Slide and page templates: title, section, content, data, summary

4. Information display
   - Maximize data-ink ratio, remove chartjunk, gridlines light or absent
   - Chart selection: which chart for comparison, trend, distribution, part-to-whole, relationship
   - Label directly instead of using legends where possible
   - Titles state the takeaway, not the topic
   - Use one accent color to focus attention, gray for everything else
   - Tables: alignment, rules, number formatting, units, sorting
   - Small multiples over cluttered single charts
   - Annotation style for callouts and sources

5. Writing on the page
   - Headline style, sentence case vs title case
   - Bullet rules (length, parallel structure, max per slide)
   - Number and date formats, abbreviations

6. Imagery and iconography
   - Photo style, illustration style, icon set and stroke weight

7. Accessibility
   - Minimum sizes, contrast, alt text, never color alone to encode meaning

Output as a reference document with a one-page quick-reference summary at the top. Use concrete values everywhere. No vague guidance like "use color thoughtfully."
