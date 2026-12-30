# M5 card layout preview

Static visual study from the [M5 Implementation Context draft](../contexts/implementation/milestones/M5-task-cards-routes.md). The selection checkbox sits at the top left. Right-aligned labels follow the requested left-to-right order: `Overdue, To Do, Medium` for the overdue example; otherwise `To Do/Done, Priority`. The footer holds elapsed modified time at right. It does not change the application or establish final visual acceptance.

- [Light mobile screenshot](m5-card-preview-mobile-light.png)
- [Dark mobile screenshot](m5-card-preview-mobile-dark.png)
- [Standalone preview source](m5-card-preview.html)

Chromium was rendered at a 390 px viewport with 2× device scale. The study uses two cards per row, 252 px card height, a two-line title cap, a three-line noninteractive detail-text cap, and the six candidate priority colors observed in the existing uncommitted card preview. The three badges on the unfinished past-due sample are right-aligned beside the left selection checkbox, in the order `Overdue`, `To Do`, `Medium`. Other cards group status directly before priority, such as `Done`, `Low`; a Done task with an earlier due date has no Overdue label. The next row shows abbreviated start on the left and due on the right, without visible field labels; full dates are in accessible names and the task view route. The footer shows `1 min ago`, `12 min ago`, `3 hr ago`, `1 day ago`, etc., on the right, from sample modification timestamps versus a fixed reference instant of 30 December 2026 12:00 UTC. Sample records are not production data. The detail strings simulate plain-text excerpts from existing Quill Delta; full content remains on the task view route.

Measured in Chromium: two cards occupy the first row, each card is 252 px tall, all top rows and date rows fit on one line, the excerpt area is 51 px, the document width is 390 px, and footers do not overflow or overlap the excerpt. M5-P01/P02 still need to review the numeric dimensions, palette, focus/selection states, safe Delta text extraction, live relative-time refresh, and the card design alongside the full existing discovery UI before implementation.
