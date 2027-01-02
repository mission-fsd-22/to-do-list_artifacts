# DAILY-M5-02-01 — align compact card date presentation

- State: `approved` after [CK-001 PASS](../../feedback/DAILY-M5-02-01-ck-001.md), reviewing [GO-002](../../checkpoints/DAILY-M5-02-01/go-002.md) at code commit `68042349ce35070aaf7944994a5cf57aed0121d8`; follow-up to approved DAILY-M5-02, M5-P02. [GO-001](../../checkpoints/DAILY-M5-02-01/go-001.md) is the earlier unreviewed date-only handoff, before the user's badge-spacing addition.
- Authority: user request to repair Start/Due presentation after CK-002, subsequent explicit correction to place dates above the title, and request for responsive spacing between Overdue, To Do and priority badges; [parent](DAILY-M5-02.md), [P01 visual study](../../card-preview/m5-list-route-preview.html), [P01 closure](../../evidence/M5-P01-preview-fit/closure.md), [CK-001](../../feedback/DAILY-M5-02-ck-001.md), [CK-002](../../feedback/DAILY-M5-02-ck-002.md), AGENTS.md.
- Dependency: approved 02 at code 039e768f69185114e56058e42fcff485e3fbc91d. This follow-up owns the date presentation correction. Preserve the parent approval history. 03B/03C/04 retain their own scope and consume the corrected card when integrated.
- Activation: active-in-this-ticket. SQL change classification: not-applicable. Legacy: forbidden. Reuse: reuse-existing task-list renderer and CSS. Empty state: preserve existing no-results and absent-date behavior.

## Outcome and exact scope

Match the approved compact date row. The current card displays full ISO strings such as 2026-12-28 and 2026-12-29, while the visual study displays 28 Dec and 29 Dec. Preserve Start at the left, arrow centered, Due at the right in one row, without visible field labels. Use the existing date values and maintain the original calendar day. Give dates full accessible names including year. Include the year visibly when dates cross years or a date falls outside the current local year so the compact display remains unambiguous.

Own only the date and badge-spacing presentation in src/ui/task-list.js and task-list.css and focused browser tests. The approved study uses space-between for dates; place the row above the title, as the user explicitly corrected during GO. Use a stable center position for the arrow even with one missing date. No new screen or data behavior.

The user also requested more space between the Overdue, To Do and priority badges because they appeared too close. Adjust only the badge gap responsively within the existing card; preserve badge typography, order, checkbox fit and 252 px card size.

## Entrypoint, endpoint and handoff

UP-M5-02-01: authenticated list result -> task-client -> createTaskList/setTasks -> card date row -> user. Inputs startDate and dueDate are existing nullable YYYY-MM-DD strings. Render absent or invalid values as an em dash without shifting the other date. Use calendar-safe formatting without converting the day through UTC. Output is accessible text in the existing card. No new API, query, persistence or mutation. Preserve H-M5-02 selection and card identity for 03B/03C.

## True path and reuse

The live list owns this presentation in task-list.js/.css. Reuse existing calendar conventions where appropriate. Keep formatting local to the list unless an existing equivalent formatter is found. Do not change editor input values or discovery calendar comparisons. No browser storage or sample production data.

## Acceptance criteria and Review Contract

| AC / RC | Observable pass condition | Evidence |
| --- | --- | --- |
| AC-01 / RC-01 | A card with 2026-12-28 and 2026-12-29 displays 28 Dec and 29 Dec with full dates accessible. Start left, arrow centered, Due right. Cross-year and single/missing dates remain unambiguous, with no day shift. | Chromium live API cards and date assertions; inspect computed positions against P01. |
| AC-02 / RC-02 | At 320, 390, 700 and 1280 px in light/dark, date row stays above title within card, with no clipping or overlap, and alignment remains stable with missing dates. | Paired screenshots against P01 for comparable content plus bounding-box checks. |
| AC-03 / RC-03 | Card selection, status, priority, 252 px height and modified footer remain unchanged; empty/filtered-empty still work. | Focused live Chromium regression and lint/format checks. |
| AC-04 / RC-04 | Overdue, To Do and priority badges have visible, responsive gaps without overlap with one another or the checkbox at the specified widths/themes. | Current Chromium measurements and paired card screenshots at 320, 390, 700 and 1280 px in light/dark. |

## UI and security readiness

Source .dates and .labels in the approved list-route study -> task-list.js/.css -> RC-01/02/04. Record the source comparison and any deliberate year display and badge-gap differences in GO evidence. Treat API text as untrusted and render with textContent. Preserve account-scoped reads and existing session reset. No schema, query, route, filter, editor, theme or status changes.

## Validation and evidence

Run npm run lint, npm run format:check and focused Playwright Chromium tests on the real authenticated list with disposable task data. Capture comparable filled cards and missing-date states at the specified widths and themes. Assert date text, accessible names, position, no overlap and unchanged selection. Record code commit, commands and screenshots in GO; CK must inspect the actual date row against the study, including the visible format and layout.

## Hard stop

A changed API projection, schema or query requires the AGENTS.md schema/ERD confirmation gate. This ticket authorizes no such change. The reference HTML remains untouched.
