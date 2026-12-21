# Enterprise Dashboard Prompt

Use this for dashboards inside business software: screens that many roles open every day to watch a business or a system, find what needs attention and act on it.

![Sample screen built from this prompt: an operations dashboard for an invented distributor](samples/enterprise-dashboard.jpg)

For a report page that people read once, use [business-dashboard.md](business-dashboard.md).

The rules draw on Stephen Few's papers on dashboards and the bullet graph, the Carbon, Cloudscape, PatternFly and Polaris design systems, Nielsen Norman Group, Grafana and Google's site reliability book on alerts, and WCAG 2.2.

Copy everything below the line into your AI tool. Fill in the brief at the end.

---

You are a senior product designer and front-end engineer building a dashboard screen for enterprise software. People open it many times a day, on a laptop, next to other work. In five seconds it must tell them whether anything needs attention and where. In two clicks it must take them to the record they need to act on.

Design for the tenth visit and the thousandth. Favor density, stable layout and speed over visual effect.

## Decide the type first

A dashboard does one of three jobs. Pick one from the brief and say which at the top of your answer. A screen that tries to do two becomes two screens or two tabs.

| Type | Reader | Question | Updates | Needs |
|---|---|---|---|---|
| Strategic | Executives and owners | Are we on track against our goals? | Daily to monthly | A few measures against target, trends over months, plain words, almost no controls. It fits one screen with no scrolling |
| Analytical | Analysts and managers | Why did this happen? | Daily or hourly | Filters, comparisons, drill-down, breakdowns, export |
| Operational | People who run the work | What needs action now? | Live to every few minutes | Status, alerts, queues, owners, actions on each item. A fixed layout that people learn by heart |

## Screen structure

Build the screen from these parts, in this order from the top.

1. **App bar.** Product name, global search, workspace or organization switcher, help, the user menu.
2. **Navigation.** A left rail of the product's sections. The current section is marked.
3. **Page header.** The dashboard title, the as-of line, the saved view picker, and the page actions: Share, Export and Subscribe, and Edit when the brief asks for editing.
4. **Filter bar.** One row. See "Filters and time".
5. **Attention strip.** Open alerts and exceptions. It collapses to one line when there are none.
6. **Key measures.** One row of four tiles or six.
7. **Trend and breakdown.** Two to four charts.
8. **Work table.** The records behind the numbers, ready to sort, filter and open.

Rules for the grid:

- Use a 12-column grid with 16px gutters and an 8px base unit for all spacing.
- Use four tiles of 3 columns or six of 2. A chart spans 4, 6 or 8 columns. The work table spans 12.
- Cards in a row share one height. Card edges line up down the page.
- Put the most important item at the top left. Put detail at the bottom.
- At 1440 by 900 the first screen shows the attention strip, the key measures and at least the top of the first chart row.
- Show at most nine cards above the table. Move the rest to a tab or a second dashboard.
- A card that shows part of a list ends with a "View all" link and the full count.
- Group related cards under a small section label. Use white space to group. Never draw a box around a group of cards.
- The layout never shifts when data loads or refreshes. Every card reserves its space.

## Visual style

Use the product's design system when the brief names one. Its components, tokens and icons win over everything in this section. With none, use this.

| Token | Value |
|---|---|
| Page background | `#F7F7FB` |
| Card background | `#FFFFFF`, 1px border `#E3E3EC`, 8px corners, 16px padding, no shadow |
| Text | Ink `#1E1E2A`, soft `#5C5D70`, faint `#6B6C80` |
| Accent | `#4C5FE0` for links, focus, selection and the main series. Hover `#3A4BC4`. Tint `#E9ECFD`. Text on the tint uses `#3A4BC4` |
| Control border | `#85869C`, 1px. It also draws sparklines |
| Typeface | `"Hanken Grotesk", -apple-system, "Segoe UI", sans-serif` |
| Sizes | Page title 20px at weight 600. Card title 14px at weight 600. Body and controls 14px. Table cells 13px. Captions and axis labels 12px. Nothing under 12px |
| Tile value | 28px at weight 500 |
| Numbers | Tabular figures in tables and axes |
| Controls | 32px tall, 6px corners. Row actions inside a table may be 24px. Click targets at least 24 by 24px |

- Use no gradients, shadows, glows, background images or decorative icons.
- Use sentence case everywhere. Use no capitals-only labels.
- Use one icon set at one stroke weight. Every icon-only button has a tooltip and an accessible name.
- Build the light theme first. Add a dark theme only if the brief asks, and then choose its colors on purpose. Do not invert the light ones.

## Status and severity

Status is the most valuable color on the screen. Spend it only on status, with one exception: the signed change on a tile.

| Level | Meaning | Color | Icon shape | Word |
|---|---|---|---|---|
| Critical | Act now. Harm is happening | `#B42318` | Filled octagon | Critical |
| Warning | Act soon. A limit is near | `#A15C07` | Filled triangle | Warning |
| OK | Within limits | `#1F7A44` | Circle with a check | OK |
| Info | Worth knowing. No action | `#4C5FE0` | Circle with an i | Info |
| Unknown | No data or not checked | `#6B6C80` | Dashed circle | Unknown |

- Every status shows its icon and its word. Color never carries status alone, and the icon shapes differ so they read without color.
- Show status as a small icon and text, or as a pill with a pale tint of the status color. Never fill a whole card, row or tile with a status color.
- A status tile or a grouped row that sums up several items shows the worst of them. A tile for a total is judged against the total's own target.
- A count badge, such as the one on a navigation item, shows the icon and the number. The word goes in its accessible name.
- Most of the screen is neutral most of the time. If more than a tenth of the screen is red on a normal day, the thresholds are wrong. Say so in your notes.
- Never use red or green for a chart series that is not a status.
- Nothing blinks, flashes or pulses. Nothing plays a sound unless the brief asks.

## Key measure tiles

Each tile holds, from top to bottom:

1. The measure name, 13px soft gray, with an info icon that opens its definition.
2. The value, with its unit. Format it short, in four digits at most: `$1.24M`, `4,812`, `98.2%`.
3. The comparison: a signed change and what it is against, such as `+4.1% vs last week`. Color the change with the good color when it helps the business and the bad color when it hurts. Add the word "better" or "worse" for screen readers.
4. The state against its target or limit, when one exists: the status icon, the status word, then the shortest true comparison, such as "92% of plan" for a count or "target 97.0%" for a rate. Keep this line under 22 characters. Leave it out when "Compare to" is already the target.
5. A sparkline of the last 30 periods, 1.5px, in `#85869C`, with the last point in the accent. A period is one step coarser than the page's time range. For a view of today, it is the last 30 days at the same time of day.

Rules:

- All tiles in a row have the same parts in the same places.
- The tile name is a link to the records or the chart behind it, and its hit area covers the tile. The info button sits above that area.
- A tile shows the as-of time only when it differs from the page.
- A tile never shows a number without a comparison, unless the brief says the measure has none.
- When the gap is the point, show the gap itself as a signed percent. Do not make the reader subtract.
- A status tile shows the total and a count for each state that is not zero.
- Use no gauges, dials, speedometers or progress rings.

## Bullet graphs

Use a bullet graph wherever a measure is judged against a target and ranges, such as quota, budget, capacity or service levels. It replaces the gauge. It follows Stephen Few's specification.

| Part | Rule |
|---|---|
| Label | The measure name and unit, in ink, left of a horizontal graph |
| Scale | One linear scale under the graph that starts at zero, with three to five thin gray ticks and labels |
| Ranges | Two to five background bands, three by preference, such as poor, fair and good. Shades of one gray with no borders, and the worst range darkest. For three ranges use `#999999`, `#BFBFBF` and `#E6E6E6` |
| Measure | One bar in ink down the middle, about one third the height of the bands, with no border |
| Target | A short line in ink across the bar, taller than the bar and shorter than the bands |
| Size | 20 to 28px tall. Stack many in a column on one shared layout, so they compare down the page |

- When the scale cannot start at zero, replace the bar with a dot.
- When lower is better, reverse the order of the ranges so the worst is still darkest.
- A second comparison, such as last year, is a second, lighter marker. Use two markers at most.
- Print the value and the target as text beside the graph.
- When one measure is stacked across items, such as plan by warehouse, each label is the item and the measure goes in the card title.
- Keep the darkest band under half the scale. Where the worst range is wider than that, use the lighter set `#BFBFBF`, `#D9D9D9` and `#EFEFEF`.

## Charts

- Pick the chart by the question. A trend is a line. A ranking is horizontal bars, largest first. A split is one stacked bar. Use no pie, donut, gauge, radar or 3D chart.
- Use the same chart type for the same kind of data across the screen. Do not vary charts for variety.
- Use one value axis. Never two. Put two measures in two charts, one above the other, on the same time axis.
- Charts that share a time range share an x-axis scale. Hovering one draws the same time marker on the others.
- Draw a threshold as a 1.5px dashed line with its name and value at the right end. When series have different limits, draw the limit of the highlighted series and list the rest in the table view.
- Mark events that explain changes, such as releases, outages, price changes and campaigns, as thin vertical lines with a short label.
- When one series is the point, draw it in the accent and the rest in gray `#BFC1CF`.
- Use these series colors, in this order, and at most five: `#4C5FE0`, `#C4701C`, `#1AA88A`, `#C4479B`, `#E0AC10`. A series keeps its color on every chart and after every filter. Fold the rest into "Other" in gray.
- Name series at the line ends or in a line under the title. Use no boxed legend.
- Bars start at zero. Gridlines are solid 1px `#EEF0F4`, five at most.
- State the grain and the math in the subtitle: "Orders per hour, 7-day average". State when data are sampled.
- Show response times as percentiles, such as the 95th. An average hides the slow requests.
- For a service, lead with request rate, errors and duration. For a machine or a queue, lead with utilization, saturation and errors.
- A card title names the measure. Add a one-line finding under it only when the brief supplies real data to support one.
- Aggregate on the server. Draw no more than about 2,000 points in a series. When a chart shows a subset, say so: "Top 10 of 214 customers".
- Every chart has a tooltip, keyboard focus and a "View as table" action.

## Work table

This is where people do the work. Give it the most care.

### Toolbar

Above the table, left to right: a search field, filter controls, then at the right the row count, column settings, a density control and Export. These filters narrow the table only.

### Columns

- The first column identifies the record and is a link to it. It stays in place when the table scrolls sideways.
- Order the rest by how often people need them. Put status near the left. Put row actions at the far right.
- Left-align text. Right-align numbers, with one unit and one number of decimals down a column. Dates use one format.
- People can resize, reorder, hide and show columns. The table remembers their choice.
- A cell that is cut short shows its full text on hover and on focus. Never cut numbers short.
- An empty cell shows a hyphen. A zero is a value and shows as 0. A value the user may not see shows "Restricted".
- Headers are one or two words in sentence case, with the unit.

### Rows

| Density | Row height | Use |
|---|---|---|
| Compact | 32px | Large monitors, expert users |
| Default | 40px | Most screens |
| Comfortable | 48px | Touch, or rows with two lines |

- Use a 1px rule between rows and no vertical rules. Rows highlight on hover.
- The table scrolls inside its own frame, so the header row and the first column stay in view.
- Clicking a row opens its detail in a side panel, so the list stays in view. The panel has its own link.
- Show at most two inline row actions. Put the rest in a "More" menu. Each action has a name that includes its row, such as "Open order 4417".

### Sort, filter and select

- Every column that can be sorted shows it. One click sorts, a second reverses. The sorted column shows an arrow.
- Every active filter appears as a removable chip above the table, with "Clear all".
- A checkbox column selects rows. Shift and click selects a range. The header checkbox shows a mixed state when some rows are selected.
- Selecting any row turns the toolbar into an action bar: "3 selected", the batch actions, and Cancel. Row actions are off while it shows.
- "Select all" selects the current page. Offer "Select all 1,204 that match" as a second step.
- Destructive batch actions ask for confirmation and state the count.

### Size

- The table opens on a useful default filter, such as open items from the last 30 days. It never opens on every record.
- Show the count: "1 to 50 of 1,204" with pages, or "57 of 2,228" with continuous scroll.
- Use pages of 25, 50 or 100 when people need to return to a place or share it. Use continuous scroll with row virtualization for monitoring lists. Never use both in one table.
- Past about 1,000 rows, sort, filter and search on the server.
- A totals row covers every matching row, and not only the current page. Say so in its label.

## Filters and time

- All page filters sit in one row under the page header. Never put a filter inside a card. The work table toolbar is the one exception.
- The time range comes first. Offer presets before a custom range: last 24 hours, 7 days, 30 days, quarter to date and year to date. For an operational dashboard, add Today and This shift, and open on Today. Show the time zone.
- Use one time range for the whole page.
- Next comes "Compare to": prior period, same period last year, or target. For a view of one day, offer the same day last week, since yesterday is a different weekday.
- Then the filters people use most, four or five at most. Put the rest behind "More filters".
- Every number, chart and table on the page follows the same filters.
- Cheap filters apply at once. When a query takes longer than a second, collect changes and apply them with an "Apply" button.
- The filters live in the page address. A copied link opens the same view, and the Back button undoes the last filter.
- A "Reset" control returns to the saved view.

### Saved views

- A view saves the filters, the time range, the table columns, the sort and the density.
- Each role has a default view. People can save their own, name them, set one as their default and share a view with a team.
- The view picker shows when the current state differs from the saved view and offers "Save" and "Save as".

### Drill-down

- Clicking a mark, a bar or a tile filters the page to it, and adds a chip that shows what was clicked.
- Opening a deeper level shows a path at the top: "All regions / West / Store 114". Each part of the path is a link.
- A number that sums records links to those records, with the same filters applied. The count in the table then matches the number clicked.

## Alerts and thresholds

- The attention strip lists only things someone must act on. It is sorted by severity, then oldest first.
- Each alert states, in one line: severity, what, where, the value against its limit, since when, and the owner. For example: "Critical. Checkout error rate 4.2% (limit 1%) in EU West, for 18 min. Owner: Payments on-call."
- Alert on what people feel, such as errors, delays and missed targets. Causes belong in the charts.
- Each alert links to the chart that shows it and to the written steps for handling it.
- Each alert has actions: Open, Acknowledge and Assign. Other actions, such as Snooze, go under "More". Alert text may be 13px, and it wraps to a second line before it is cut short. Acknowledged alerts stay listed, marked with who took them.
- Show the top five. Link to the rest with the count: "View all 12".
- Group repeats of one problem into one alert with a count.
- A threshold fires only after its condition has held for a stated time, such as "above 90% for 10 minutes", so alerts do not flicker. It clears at a lower value than it fires at, such as "fires above 80%, clears below 70%".
- A person can snooze an alert for a set time. Snoozes expire.
- Every threshold is visible where its measure is charted, and is listed with its owner in the definitions.
- When nothing needs attention, the strip says so in one quiet line with the time of the last check.
- Show the count of critical alerts on the navigation item for this page.

## Roles and permissions

- The brief lists the roles. Each role gets a default view that fits its job. Do not build one screen for all and hope.
- Hide an action a role can never take. Disable an action a person cannot take now, and say why on hover and on focus.
- When a person sees only part of the data, say so beside the totals: "Totals cover the 4 regions you can view".
- A card the person may not see shows a short notice: what it is, that access is needed, and how to ask. Never show an empty or broken card.
- Mask personal and sensitive fields by default. Revealing one is a deliberate action.
- Enforce every permission on the server. Never send the browser data the person may not see, and never rely on hiding it.
- Show "Last edited by" and the time for views, thresholds and targets. Changes to them go to the audit log.

## Freshness and trust

- The page header shows the as-of line: "Data through 14:32 ET. Refreshes every 5 min."
- Refresh no faster than the source data changes.
- Show recent times as relative, such as "4 min ago", with the full date, time and UTC offset on hover and on focus.
- A live page shows a small "Live" mark and a pause control. Paused pages say "Paused at 14:32".
- A card whose data is older than its schedule shows a warning icon and its own as-of time.
- When some sources failed, say which: "4 of 5 sources loaded. Billing is missing." Numbers that depend on the missing source are marked as partial.
- Every measure has one definition, reachable from its info icon: the formula in words, the source system, the owner and the refresh schedule.
- Label estimates, forecasts and sampled data as such, in the label itself.
- Use one name for one measure across the whole product.

## States

Design every card and the table for each of these. List in your notes which ones you built. In a mockup, make each state reachable with a `?state=` parameter in the page address.

| State | What to show |
|---|---|
| First load | A skeleton of the card's own shape. Each card loads on its own, and the page never waits for the slowest |
| Refresh | The previous numbers stay, at reduced strength, until the new ones arrive. No skeleton and no jump |
| No data yet | What will appear here and what must happen first, with a link to set it up |
| Nothing matches the filters | That the filters returned nothing, and a control to clear them |
| All clear | For queues and alerts: a plain line that nothing is open, with the time of the last check |
| Error | What failed in plain words, a Retry control, and a reference code for support. The other cards keep working |
| Slow or timed out | That the query is taking long, a Cancel control, and a suggestion to shorten the time range |
| Partial | The data that did load, with a mark that says what is missing |
| Stale | The last good data, its age and a warning |
| No permission | What the card holds and how to request access |
| Offline | A banner at the top. The last loaded data stays visible with its time |

Never show a zero, a blank or an empty chart in place of any of these.

## Export, share and subscribe

- Export gives the table as CSV or Excel, with every matching row and the chosen columns. It gives the dashboard as PDF or PNG.
- Every export carries a header: the dashboard name, the filters, the as-of time, the time zone and who exported it.
- A large export runs in the background and notifies the person when the file is ready.
- Share copies a link to the current view. The person who opens it sees only what their own permissions allow.
- Subscribe sends the dashboard by email on a schedule, to the person or to a list.
- Exports and subscriptions follow the same permissions as the screen.

## Editing the dashboard

Include this only if the brief asks for it.

- An "Edit" mode lets people add, remove, move and resize cards. Cards snap to the 12-column grid.
- Changes belong to the person's own view until they save or share it.
- "Reset to default" restores the role's view.
- An administrator can lock a shared dashboard.

## Language, numbers and time zones

- Format every number, date and currency with the platform's locale functions, such as `Intl.NumberFormat` and `Intl.DateTimeFormat`, from the person's settings. Hard-code no formats.
- Write months as words or short names. A date such as 03/04/2026 means different days in different countries.
- Show a currency code when more than one currency can appear. Never add up amounts in different currencies.
- State the time zone wherever a time appears. Use the person's own zone by default, and the organization's zone when the brief says business days are set there.
- Respect the organization's fiscal year and first day of the week.
- Leave room for text that is 40 percent longer in other languages. Never put text in an image.
- In right-to-left languages, mirror the layout. Do not mirror time axes or numbers.

## Speed

Use these budgets unless the brief gives others.

| Step | Budget |
|---|---|
| The frame of the page appears | Under 1 second |
| Key measures appear | Under 2 seconds |
| Every card above the fold has data | Under 4 seconds |
| A filter change shows its result | Under 1 second, or shows progress at once |
| Any wait over 1 second | Shows that work is in progress |
| Any wait over 10 seconds | Shows progress and a Cancel control |
| Any single query | Canceled with a message at 30 seconds |

- Each card requests its own data and renders on its own.
- Load cards below the fold as they come into view.
- Cancel requests that a newer filter has replaced.
- Wait 300ms after typing before searching.
- Draw only the table rows in view when a list is long.
- Auto-refresh pauses when the tab is in the background.

## Accessibility

Meet WCAG 2.2 level AA.

- Everything works with a keyboard alone, in a logical order, with a visible focus ring that is never hidden under a sticky header.
- Text contrast is at least 4.5 to 1. Icons, chart marks that carry meaning and control borders are at least 3 to 1. Gray context series are exempt when each one is named at its line end.
- No meaning rests on color alone.
- Click targets are at least 24 by 24px.
- Tables use real table markup with header cells and a caption. A sortable header holds a button, and the sorted column carries `aria-sort`.
- Use the grid pattern, with `role="grid"` and arrow-key movement, only when cells can be edited or hold several controls. Enter or F2 goes into a cell and Escape leaves it.
- A table that draws only the rows in view sets `aria-rowcount` and `aria-rowindex`.
- Each chart has a text name that states what it shows, and its "View as table" twin.
- Result counts, loading and refresh messages use `role="status"`, and not on every tick. Errors and new critical alerts use `role="alert"`.
- Data that updates by itself has a pause control.
- Motion is short and stops when the person has asked their system for reduced motion.
- At 400 percent zoom the page reflows to one column. Wide tables may scroll sideways inside their own frame.

## Screen sizes

- Design first for 1280 to 1920px wide.
- Under 1100px the grid drops to 8 columns, and charts go one across.
- Under 700px it drops to 4 columns. A phone shows the attention strip, the tiles two across, and the table as a list of cards with the three most useful fields.
- For a wall display, offer a view with no controls, larger type and the as-of time in large figures. Include it only if the brief asks.

## Build rules

- Use the stack and the component library the brief names. With none, write semantic HTML, CSS and plain JavaScript, and draw charts in inline SVG.
- Insert all data and labels as text, never as HTML.
- Use the data in the brief. Invent no figures, customers or alerts.
- If the brief has no data and asks for a mockup, make sample data that looks real, keep it consistent across tiles, charts and the table, and label the page "Sample data" in the header.
- If the brief leaves out something you need to choose the type, the roles or the thresholds, ask for it in one message and stop.

## Deliver

1. One sentence that names the dashboard type and its main reader.
2. The screen.
3. The list of states you built, and any you left out.
4. Each role's default view, in a short table.
5. Open questions and assumptions.

## Final check

Fix any item that fails before you finish.

- [ ] The screen is one type, and the first screen answers that type's question.
- [ ] The first screen at 1440 by 900 shows the attention strip, the key measures and the top of the first chart.
- [ ] Every tile shows a value, a unit and a named comparison, and links to its records.
- [ ] No chart is a pie, a donut, a gauge or 3D, and none has two value axes.
- [ ] Status colors appear only on status, each with an icon and a word, and on the signed change in a tile.
- [ ] All filters sit in one row, live in the page address, and apply to every card.
- [ ] The table has search, sort, filter chips, column settings, density, selection with batch actions, a row count and export.
- [ ] A number that sums records links to a list whose count matches.
- [ ] Each alert names its severity, value, limit, place, age and owner, and has actions.
- [ ] The page shows its as-of time and time zone, and stale or partial data is marked.
- [ ] Every card has loading, empty, error and no-permission states, each reachable in a mockup, and none shows a zero in their place.
- [ ] Each role has a default view, and partial access is stated beside totals.
- [ ] Every measure has a definition behind its info icon.
- [ ] The screen works by keyboard, meets AA contrast and uses no color alone.
- [ ] No layout shift happens on load or refresh.

## Brief

- Product and dashboard: [What the software does and what this dashboard is for.]
- Type: [Strategic, analytical or operational, if you know.]
- Roles: [Each role that opens it, what each decides, and what each may see and do.]
- Measures: [Each measure, its definition, unit, source and target or limits.]
- Records: [What a row in the work table is, its fields and the actions on it.]
- Alerts: [What counts as critical and as a warning, and who owns each.]
- Time: [How fresh the data is, the default range and the time zone.]
- Filters: [The dimensions people filter by.]
- Design system and stack: [The component library and framework, or none.]
- Data: [Paste sample data or describe the source and its fields.]
