# DAILY-M5-03C — activate selected actions and confirmed deletion

- State: `planned`; batch 3; M5-P03C; code repository `https://github.com/mission-fsd-22/to-do-list`, baseline `703343e3e552ed944153b86adeb163430e388c3b`.
- Authority: [set](README.md), M5, D-11/12/13, P01 closure, Project/Stack v4, source HTML and AGENTS.md. Dependencies: accepted 02 selection, 03A API/result, 03B routes/modal. Successor: 04 gate.
- Activation: `active-in-this-ticket`; RD-M5-02/04/05/06. Legacy: `forbidden`. SQL: `not-applicable` in this ticket; consume confirmed 03A API. Empty: ES-M5-03C.

## Outcome and exact scope

`task-client.js` connects visible-page selection to 03A selected Done/Delete; discovery owner displays contextual selected count and Done/Delete below `#activeFilters`. Done is disabled with no selected TODO and changes only selected TODO; already-Done selected tasks skip. Delete from `/` or `/:id` uses 03B's same confirmation modal, exact `Delete tasks` and `Yakin untuk menghapus X Tasks?` (one for detail), and calls `POST /delete` with selected ID array only after confirmation. Single deletion then replaces detail history with `/`; bulk action stays on list. Refresh list counts, membership, Overdue label and page after successful mutation; report changed/skipped partial/stale results without exposing foreign IDs. Cancellation makes no request or mutation; failure stays on page/modal with retry/cancel and no false success. No Settings Delete All change.

## Entrypoint, endpoint, handoff and use path

Entrypoint: contextual Done/Delete on `/` from 02 `{visibleTaskIds,selectedTaskIds,queryIdentity,page}` or detail Delete with route task ID from 03B; all IDs untrusted to server. Confirmation request carries frozen count/IDs and focus trigger, current session is authoritative. Endpoint: account-owned API changed/skipped response followed by current discovery reload, selection reconciliation and visible success/partial/error; confirmed single delete routes `/`. `H-M5-03C`: integrated card/route/action workflow and code-bound evidence to 04/M7. `UP-M5-03C`: authenticated shell → selected cards/detail → shared modal when deleting → 03A API or existing single status → server-owned rows → refreshed UI/user. No client loop over per-task delete/status or local mutation as substitute.

True path: only new selected action toolbar and shared task confirmation; retire old row Delete confirm and direct completion checkbox. `ES-M5-03C`: no visible cards/selection means no actionable Done/Delete; selected all-Done disables Done; stale/foreign IDs yield skipped count with no cross-account change; first eligible selection enables action. Selection clears on page/filter/session changes and after successful bulk action as appropriate.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, evidence, forbidden substitute and regression |
| --- | --- | --- |
| AC-01 / RC-01 | D-11/13: contextual count/Done/Delete appears under `#activeFilters` only for selection; selected Done updates only TODO, disables for all-Done/no selection, refreshes membership/count/Overdue | Chromium live API mixed TODO/DONE, filters, 1/50 selection, partial/stale, theme/mobile/desktop and focus; verify DB/API counts. Client-only status forbidden. |
| AC-02 / RC-02 | D-11/12/P01: list/detail Delete uses one shared modal, frozen X count, Cancel/Escape/backdrop no request, confirm sends bounded array to `POST /delete`; single success replaces URL with `/` | Chromium list/detail cancel/success/error/pending/retry, focus trap/return, two accounts, light/dark 390/1280 captures and DB rows. Old native confirm or Settings dialog rewrite forbidden. |
| AC-03 / RC-03 | D-12/13: partial/stale response reports changed/skipped, refreshes actual account-owned state and does not leak foreign ID; 401 clears protected selection/form data | Live Chromium + disposable API/DB two accounts, foreign/stale IDs, 401/503 and retry. Mock-only or optimistic deletion forbidden. |
| AC-04 / RC-04 | D-10: affected lint/format and integrated action tests pass; no dormant 03A endpoint or old list action remains; handoff to 04 recorded | `npm run lint`, `npm run format:check`, focused `npm test` and `npm run test:db`; code SHA, logs, source→owner→AC→evidence/diff ledger. Unit-only API success forbidden. |

## Security and UI readiness; stop

SR-M5-01 (`implement-now`, RC-01/03) consumes server ownership and bounded result, never infers owner from UI; SR-M5-03 (`preserve-seam`, RC-03) session reset; SR-M5-05 (`implement-now`, RC-02) confirm before deletion, pending/failure feedback. 03B owns the modal surface/focus; this ticket owns deletion text/activation and selected-toolbar variation. Stop if 03A changed response/ownership contract or 03B cannot return the agreed modal outcome; resolve owner ticket before activation, do not add local duplicate.
