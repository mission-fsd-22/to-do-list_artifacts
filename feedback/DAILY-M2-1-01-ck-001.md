# CK-001 — DAILY-M2-1-01

- Result: `PASS` (first review).
- Batch `1`. Frozen [ticket](../tickets/M2.1-code-centralization/DAILY-M2-1-01.md); reviewed [GO-001](../checkpoints/DAILY-M2-1-01/go-001.md), state `awaiting_review`.
- Code repository `https://github.com/mission-fsd-22/to-do-list`, reviewed commit `854a5d7a3216b6edd540896b1ce8ffc10127b91c`; `HEAD` matches and code worktree is clean.
- Artifact repository `https://github.com/mission-fsd-22/to-do-list_artifacts.git`; pre-write commit `fba1468bd0c60169d01ebf3e8b8a4db2ae475334`; index and worktree clean before this review.

## Review Contract

| Row | Ticket authority | Independent review and evidence | Outcome |
| --- | --- | --- | --- |
| RC-01 | AC-01 / C-01 / D-01 | Inspected `src/ui/json-transport.js`, `src/ui/account-client.js`, and `src/ui/task-client.js`. Both clients import and call the shared transport; only the shared module owns `fetch`; old local request definitions and duplicate direct fetch paths are absent. The transport sets same-origin credentials, conditionally sends the JSON content type for a body, represents 204 explicitly, maps empty/malformed/JSON-null bodies to the documented null convention, retains HTTP status/error bodies, and lets rejected fetches propagate. The focused Chromium run covers both real callers and DELETE 204. Evidence at artifact commit `fba1468bd0c60169d01ebf3e8b8a4db2ae475334`: `evidence/DAILY-M2-1-01-go-001/focused.log` (blob `fa419382fbd748bf5dc790b71ac245776d330251`) and `chromium.log` (blob `40ca421316b2c7693f5b9219cd78a78d6145cb13`). | PROVEN |
| RC-02 | AC-02 / M2 | The committed Chromium evidence exercises signed-out/profile 401, login/logout, zero-task empty state, task list/mutate/reload, 204 deletion, HTTP error body, invalid/empty response handling, and network rejection through live application paths. Account and task policy remains in their respective clients. The submitted desktop/mobile and equivalent source captures map the affected welcome/login, shell/empty, and task-list states to the ticket UI contract; task evidence also covers filled desktop/mobile states. The prototype remains unchanged. Evidence is in the same committed evidence directory, including `transport-account-http-error.png` (blob `ef3dd42782ba52b786b2e670abca0d696eda49f7`), `transport-profile-invalid-body.png` (blob `e01171ac46974cd7c29a7fa631e83e7f3bc66629`), `transport-task-invalid-body.png` (blob `d0bb74a9776e5ebc73c4031f9fa69c3dc80dd59b`), and `transport-task-network-error.png` (blob `8c7c54911a6d539216a55756b80e2f68b8208459`). `chromium.log` records 21/21 tests passing, including the real live DB-backed account/task paths. | PROVEN |
| RC-03 | AC-03 / D-10 | Current-commit evidence records `npm run lint` exit 0 and `npm run format:check` exit 0, alongside focused Chromium success. Verified the committed logs and package scripts/config scope: `lint.log` (blob `ff30aee3b0b57931cd523bde93564a4617351e65`) and `format.log` (blob `2970f5a99278ba8ffbf7f71b4b9943a5ffea2ead`) at the artifact commit above. | PROVEN |

No CK findings: all ticket-defined Review Contract rows are proven. No `Frozen Finding Closure Matrix` is applicable because there are no findings.

## Use path and boundaries

Independently traced the committed production path from `index.html` through `account-client.js` and its account actions, and through the imported `task-client.js` task actions, into the shared transport and existing account/task API endpoints, then back to the caller-owned UI state. Neither prior local transport function nor an unapproved fallback remains. The live Chromium evidence reaches the real application path rather than only importing the helper in a unit test.

No database/query/schema work is in this ticket (ticket marks SQL `not-applicable`); no database gate or migration review is required. No server, API contract, persistence, prototype, or layout change was introduced. M3/M4 surfaces and unrelated regressions were not added to this review scope.

## Decision

`PASS` for DAILY-M2-1-01. The committed implementation satisfies AC-01 through AC-03 and their required evidence. This review does not approve successor tickets or M2.1 aggregate completion.
