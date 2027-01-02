# nates-software-prompts

Writing, design and software prompts for Claude, ChatGPT or any other AI tool. Each one is a Markdown file you copy and paste. Browse them with their samples at https://nates-software-prompts.pages.dev/. Self-hosted on GitForge at https://forge.nates-software.com/nate/nates-software-prompts and mirrored on GitHub.

```
git clone https://github.com/natemcguire/nates-software-prompts.git
cd nates-software-prompts
pbcopy < business-writing.md    # macOS: copies the prompt
```

## Prompts

| File | Use it for |
|---|---|
| [business-writing.md](business-writing.md) | Proposals, statements of work, memos and reports |
| [anti-slop-writing.md](anti-slop-writing.md) | Writing or editing prose so it reads as plain and specific |
| [creative-writing-without-slop.md](creative-writing-without-slop.md) | Persuasive data stories, research reports, visual essays and executive briefs built as web pages: sharp, colorful and easy to scan, with zero AI slop |
| [readme-writing.md](readme-writing.md) | Project READMEs, checked against the code |
| [business-ux-writing.md](business-ux-writing.md) | The words in business software: page titles, navigation, buttons, labels, info tooltips, status words, errors and empty states |
| [slack-prompt.md](slack-prompt.md) | Slack messages: a friendly summary first, then short labeled lines with enough context to act on, in Slack formatting and with no filler |
| [social-media-posts.md](social-media-posts.md) | Posts for X, Threads, LinkedIn, Instagram and Facebook: three angles on one idea, with no hashtags, emojis or engagement bait |
| [business-dashboard.md](business-dashboard.md) | Business dashboards and data pages: white, tight and easy to scan, restrained color, with separate sizes for proposals |
| [enterprise-dashboard.md](enterprise-dashboard.md) | Dashboards inside business software: alerts, key measures, bullet graphs, work tables, filters, roles and page states |
| [web-application-setup.md](web-application-setup.md) | Starting or repairing a multi-user web application: user tables, roles, internal and external users, data per client and routes |
| [stop-anthropic-spyware.md](stop-anthropic-spyware.md) | Auditing and blocking hidden third-party trackers, disguised CNAME fraud beacons, reverse-proxied analytics and CLI telemetry across Claude apps |
| [creative-advertising.md](creative-advertising.md) | Ads, campaigns, landing pages and brand creative: Red Antler circa 2017, Mad Men, award-winning |
| [visual-style-guide.md](visual-style-guide.md) | Style guides: text styles, color, layout and charts for documents, decks and dashboards |
| [the-list.md](the-list.md) | Lists and to-do lists: wide rows with columns on a computer, one column with large buttons on a phone. Style only |
| [style-guide-example.md](style-guide-example.md) | A finished style guide made with visual-style-guide.md: type, color, layout, charts and tables, with sources |
| [web-eras/](web-eras/README.md) | Web pages in the style of one year, 2006 to 2025: 30 prompts, each with the year's cultural moments and the sites people copied |
| [visual-display/](visual-display/README.md) | Data graphics by the principles in Edward Tufte's The Visual Display of Quantitative Information: 11 prompts for integrity, data-ink, time-series, maps, small multiples, tables and sparklines |

## Usage

1. Open a prompt and copy everything below the line.
2. Paste it into your AI tool.
3. Fill in the brief or paste your draft at the end. The style guide prompt has its blanks in the first paragraph. The README prompt needs no input when you run it in a coding agent.

To apply a prompt to every session, add its rules to your project's `CLAUDE.md` or `AGENTS.md`.

## Site

`site/` builds the pages at https://nates-software-prompts.pages.dev/ from the Markdown files and the samples.

```
cd site
npm install
node build.mjs      # writes site/dist
npm run deploy      # builds, then uploads site/dist to Cloudflare Pages with wrangler
```

The build makes thumbnails with `sips`, so it needs macOS. It needs Node 22 or later, Google Chrome and `ffmpeg`.

Every page gets the tags a shared link needs, a 1200x630 image and a 6 second silent video. `site/share.mjs` makes the image and video. The first build takes about 90 seconds. Later builds remake only what changed.
