# M5 P01 preliminary preview fit check

- Code repository: `https://github.com/mission-fsd-22/to-do-list`; source code commit `703343e3e552ed944153b86adeb163430e388c3b` (unchanged).
- Subject: committed standalone `card-preview/m5-list-route-preview.html`; Playwright Chromium, 900 px viewport height, 320/390/700/1280 px widths, light and dark themes.
- Method: loaded the preview, replaced the first sample card's title with a long 129-character title and its excerpt with repeated plain text, then lengthened both visible dates. Measured DOM boxes and overflow. This injection is a visual stress case; it does not pass through the task API or prove Quill Delta extraction. Selected all visible preview cards separately at 320/390 px to measure the contextual action bar.

| Width | Grid columns | First card | Page overflow | Badge/date/footer fit | Selected action bar |
| --- | --- | --- | --- | --- | --- |
| 320 px | 1 | 292 × 252 px | 0 px | Fits in light/dark | Fits in light/dark |
| 390 px | 2 | 176 × 252 px | 0 px | Fits in light/dark | Fits in light/dark |
| 700 px | 2 | 291 × 252 px | 0 px | Fits in light/dark | Not measured |
| 1280 px | 4 | 238.5 × 252 px | 0 px | Fits in light/dark | Not measured |

The long title and excerpt were visibly clamped, with the footer remaining inside the card. Captures: [390 light](long-390-light.png), [390 dark](long-390-dark.png), [320 light](long-320-light.png). The badge text in the two-column mobile cards is very small in this preview (CSS 9 px); visual fit alone does not establish readable type or contrast. No exact contrast measurement, long validated Delta, real MySQL record, empty/filtered state, route behavior, or production UI is proved here. The selected preview remains a candidate; complete the [P01 matrix](../../contexts/implementation/milestones/M5-task-cards-routes.md#p01-card-fit-review-before-ticket-generation) before freezing its dimensions or creating final M5 tickets.
