# CK-001 — DAILY-M2-1-03

- Result: `PASS` (first review).
- Batch `3`. Frozen [ticket](../tickets/M2.1-code-centralization/DAILY-M2-1-03.md); reviewed [GO-001](../checkpoints/DAILY-M2-1-03/go-001.md), state `awaiting_review`, internal readiness `READY_FOR_CK`.
- Code repository `https://github.com/mission-fsd-22/to-do-list`, reviewed commit `d8cd892aa801ec95f5c2e3f66d203d7c6e2aaaa8`; `HEAD` matches and worktree was clean.
- Artifact repository `https://github.com/mission-fsd-22/to-do-list_artifacts.git`; pre-write commit `36f83dc0009511df0a97a9ff33c8edc9e032428f`; index and worktree clean before this review.

## Review Contract

| Row | Ticket authority | Independent review and evidence | Outcome |
| --- | --- | --- | --- |
| RC-01 | AC-01 / C-03: both `updateTask` and `setTaskStatus` consume one private completed-at transition expression and parameter rule while retaining separate PUT/PATCH statements, owner predicate, session modifier, transaction and existing response/error behavior. | Inspected committed diff and caller path in `src/task-repository.js` and `src/app.js`. `completedAtTransition(status)` is the single shared expression owner; both updates spread its single parameter before their existing bindings. Both queries retain `WHERE id = ? AND account_id = ?` and call through `mutate`. The HTTP/DB cases are in `tests/task-api-db.js`; recorded `npm run test:db` passed (evidence blob `70c9aa3281a2a4f71b923744c2db5ced46a96cf9`). | PROVEN |
| RC-02 | AC-02 / D-06: each real PUT and PATCH path proves TODO→DONE, DONE→DONE, DONE→TODO and TODO→TODO, precise timestamp behavior, foreign/absent 404, and failed-write rollback with no success response. | Inspected the real Express routes and two-account API/DB assertions. `tests/task-api-db.js` reads persisted rows, checks exact timestamp equality/retention/null, verifies account and modifier identity, checks foreign/absent 404, and injects a failing trigger for both writes before asserting the row remains unchanged. Live Chromium exercises task completion and reopening at desktop/mobile; reviewed the filled/Done/reopened source and app captures. Chromium evidence blob `ec216ca089b70a661617f15a4787a9f82f116ca4`; DB evidence blob `70c9aa3281a2a4f71b923744c2db5ced46a96cf9`. | PROVEN |
| RC-03 | AC-03 / ticket database approval: approved schema/ERD unchanged; only migrations 001/002; test DB is ephemeral and cleaned. | The ticket set records explicit approval for the existing schema/ERD and this expression-only query extraction. The reviewed commit changes no migration file. `inventory.log` records the migration graph and zero leftover disposable fixture directories (blob `7b0d0da065df24b89cac1b1988b5097341aa28ef`). DB evidence records approved columns/types/keys and migration ledger 001/002 (blob `70c9aa3281a2a4f71b923744c2db5ced46a96cf9`). No new query was executed during this review; the submitted integration evidence was inspected. | PROVEN |
| RC-04 | AC-04 / D-10: current-commit lint, format, focused API/DB, and direct Chromium status regression pass. | Verified package scripts and submitted logs identify reviewed code commit `d8cd892aa801ec95f5c2e3f66d203d7c6e2aaaa8`: lint exit 0, blob `ff30aee3b0b57931cd523bde93564a4617351e65`; format exit 0, blob `2970f5a99278ba8ffbf7f71b4b9943a5ffea2ead`; DB suite exit 0, blob `70c9aa3281a2a4f71b923744c2db5ced46a96cf9`; Chromium `28 passed`, blob `ec216ca089b70a661617f15a4787a9f82f116ca4`. The visual references exist at the submitted artifact commit and show matching task data/status states at 1280×900 and 390×844. | PROVEN |

No CK findings: all ticket-defined Review Contract rows are proven. No `Frozen Finding Closure Matrix` is applicable because there are no findings. No scope-change observation is required.

## Use path and UI source binding

Independently traced `src/ui/task-list.js` checkbox and `src/ui/task-editor.js` status choice through `src/ui/task-client.js`, to the authenticated Express PUT `/api/tasks/:id` and PATCH `/api/tasks/:id/status` routes, to `updateTask` / `setTaskStatus`, the private transition expression and owner-scoped MySQL updates, then the saved task JSON response back to the client. Both paths are production reachable and covered by the submitted HTTP/DB evidence; no fallback CASE remains in either update.

The ticket binds the reference HTML `#tasks` checkbox/Done and `#modal` status choice to the existing task list/editor owners and AC-02/04. The saved evidence includes filled, Done and reopened states for desktop and mobile with matching fixture fields. I visually inspected the desktop Done source/current captures; task row, priority, dates, checkbox, strike-through and checklist state correspond. Surrounding overview/filter/pager and Settings differences are explicitly outside the ticket's UI scope. Source HTML remains the baseline reference (SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`).

## Decision

`PASS` for DAILY-M2-1-03. The committed implementation and submitted evidence satisfy AC-01 through AC-04 and their explicit review requirements. This review does not approve successor tickets or M2.1 aggregate completion.
