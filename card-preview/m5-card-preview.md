# M5 card layout preview

Static visual study from the [M5 Implementation Context draft](../contexts/implementation/milestones/M5-task-cards-routes.md). It does not change the application or establish final visual acceptance.

- [Light mobile screenshot](m5-card-preview-mobile-light.png)
- [Dark mobile screenshot](m5-card-preview-mobile-dark.png)
- [Standalone preview source](m5-card-preview.html)

Chromium was rendered at a 390 px viewport with 2× device scale. The study uses two cards per row, 244 px card height, and the six candidate priority colors observed in the existing uncommitted card preview. Overdue sits immediately left of To Do only on the unfinished past-due sample. A Done task with an earlier due date has no Overdue label. Sample records and the fixed date of 30 December 2026 make these states visible; they are not production data.

Measured in Chromium: two cards occupy the first row, each card is 244 px tall, the document width is 390 px, and footers do not overflow. M5-P01/P02 still need to review the numeric dimensions, palette, focus/selection states, and the card design alongside the full existing discovery UI before implementation.
