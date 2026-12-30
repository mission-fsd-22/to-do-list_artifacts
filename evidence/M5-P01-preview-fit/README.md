# M5 P01 preview fit check

The measurements below use the [archived pre-correction list study](m5-list-route-pre-correction.html). After the user's visual review, the current [list study](../../card-preview/m5-list-route-preview.html) restores the mobile Task overview toggle, removes checked-card outlines, and applies the selected 10 px badge spacing. See the [correction and Chromium captures](closure.md#card-decision). Historical captures and raw results remain attached to their original study.

- Code repository: `https://github.com/mission-fsd-22/to-do-list`; source code commit `703343e3e552ed944153b86adeb163430e388c3b` (unchanged).
- Subject: archived standalone `m5-list-route-pre-correction.html`; Playwright Chromium, 900 px viewport height, 320/390/700/1280 px widths, light and dark themes.
- Method: loaded the preview, replaced the first sample card's title with a long 129-character title and its excerpt with repeated plain text, then lengthened both visible dates. Measured DOM boxes and overflow. This injection is a visual stress case; it does not pass through the task API or prove Quill Delta extraction. Selected all visible preview cards separately at 320/390 px to measure the contextual action bar.

| Width | Grid columns | First card | Page overflow | Badge/date/footer fit | Selected action bar |
| --- | --- | --- | --- | --- | --- |
| 320 px | 1 | 292 × 252 px | 0 px | Fits in light/dark | Fits in light/dark |
| 390 px | 2 | 176 × 252 px | 0 px | Fits in light/dark | Fits in light/dark |
| 700 px | 2 | 291 × 252 px | 0 px | Fits in light/dark | Not measured |
| 1280 px | 4 | 238.5 × 252 px | 0 px | Fits in light/dark | Not measured |

The long title and excerpt were visibly clamped, with the footer remaining inside the card. Captures: [390 light](long-390-light.png), [390 dark](long-390-dark.png), [320 light](long-320-light.png). The badge text in the two-column mobile cards is very small in this preview (CSS 9 px); visual fit alone does not establish readable type or contrast. No exact contrast measurement, long validated Delta, real MySQL record, empty/filtered state, route behavior, or production UI is proved here. The selected preview remains a candidate; complete the [P01 matrix](../../contexts/implementation/milestones/M5-task-cards-routes.md#p01-card-fit-review-before-ticket-generation) before freezing its dimensions or creating final M5 tickets.

## Follow-up measurement on contract-valid content

[Repeatable Chromium script](measure-valid-content.mjs) and [raw measurements](valid-content-results.json) use six draft fixtures checked by `validateTaskDraft`, including a 255-code-point title and a validated 30,000-code-point, five-operation Quill Delta with formatted text and checklist lines. The script extracts the Delta's text into the standalone preview as inert text. It tests Low/Medium/High, To Do/Done/Overdue, null and boundary dates, both themes, all selected action controls, and 320/390/700/1280 px widths. This remains a preview measurement: no API, MySQL, production Delta rendering, or application UI is exercised.

| Width | Columns | Card width × height | Page/action overflow | Badge/date/title/excerpt/footer collision |
| --- | --- | --- | --- | --- |
| 320 px | 1 | 292 × 252 px | none | none |
| 390 px | 2 | 176 × 252 px | none | none |
| 700 px | 2 | 291 × 252 px | none | none |
| 1280 px | 4 | 238.5 × 252 px | none | none |

Results are the same in light/dark. The long title and Delta excerpt clip at their intended two- and three-line limits; the footer remains visible. Computed contrast ratios: card foreground on the six priority surfaces ≥8.11:1, priority text on its translucent badge ≥10.30:1, Overdue text/background 6.92:1 light and 7.45:1 dark, and New button 7.06:1 light and 7.66:1 dark. These are computed CSS color comparisons, not a full accessibility audit of every state.

The archived baseline badges are 9 px. Simply raising them to 11 px at 390 px shrinks the 16 px checkbox to 14.41 px and visibly clips it: [11 px light](valid-390-light-11px.png). A 10 px variant with 1 px badge gap, 2 px label/priority horizontal padding, and `flex-shrink: 0` on the checkbox fits the full three-badge row and preserves the 16 px checkbox in both themes: [10 px light](valid-390-light-10px-tight.png), [10 px dark](valid-390-dark-10px-tight.png). Direct 11 px with tightened spacing still overlaps the checkbox. The 10 px adjustment was selected after visual review against the chosen captures; see the [P01 closure](closure.md). The current study applies it. Baseline captures: [390 light](valid-390-light.png), [390 dark](valid-390-dark.png), [320 light](valid-320-light.png), [320 dark](valid-320-dark.png).
