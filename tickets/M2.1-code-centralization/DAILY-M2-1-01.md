# DAILY-M2-1-01 — one browser JSON transport

- State: approved; batch 1; milestone M2.1-P01/C-01. Code baseline: https://github.com/mission-fsd-22/to-do-list at 1ce6543e850039f25a804cb5d5e99bf90859b2ad.
- Authority: [M2.1](../../contexts/implementation/milestones/M2.1-code-centralization.md), [audit C-01](../../evidence/DAILY-M2-1-audit/audit-report.md), [D-01/10](../../contexts/implementation/decisions.md), [set](README.md). Dependency: M2 closeout. Successor: 05; H-01 to existing account/task callers.
- Activation: active-in-this-ticket. Reuse: RD-01 extract-shared; RD-07 reuse-existing; RD-05 keep-local. Legacy: forbidden. SQL: not-applicable. Empty state: no profile/session or no tasks retains existing UI/API behavior.

## Outcome and exact scope

Give same-origin JSON fetch one browser transport owner. Replace local request functions in src/ui/account-client.js and task-client.js. Both callers use the shared result shape and keep their own messages, 401/session handling, generation guard, pending/busy behavior and UI effects. No endpoint, session policy, account/task data schema or page layout changes. No new production export solely for tests.

## Entrypoint, endpoint, handoff, expected use-path

UP-01: existing account actions (profile/register/login/logout) and task actions (list/read/create/edit/status/delete) in the two clients call the shared transport with path string and fetch options {method?, body?}; browser-supplied body is untrusted and API/server remains the validator. The helper sends same-origin credentials and JSON content type for body requests, returning {ok:boolean,status:number,body?: parsed JSON/null} with an explicit 204 representation. Malformed/empty response body follows one documented result convention that each caller handles; network rejection propagates as a failure. H-01 transfers that result to each client, where response policy remains local. The visible endpoint is existing account/task UI state or failure message. Production composition starts at account-client.js loaded by index.html; task-client is its imported consumer. Prove both real paths in Chromium, not merely helper tests.

True path: both clients → shared transport → same-origin API → local client policy. Remove both former local request definitions and direct duplicate transport code. No fallback branch. No persistence changes or SQL files. Empty / first-use behavior: profile 401 shows signed-out state and zero task result shows existing empty list; no hidden seed or synthetic success.

## Security readiness and invariants

SR-01 implement-now (D-01, OWASP ASVS API/session, NIST SC/SI): preserve same-origin credentials and server-owned identity; do not attach account ID or token from browser. SR-01b preserve-seam: network/invalid-body errors stay distinguishable from HTTP status so account/task clients retain their own handling. Preserve CSRF controls in existing server routes, auth/logout 204 behavior, and no cross-account task disclosure. No security-policy decision or new provider is introduced.

## Acceptance criteria and Review Contract

| AC / RC | Authority; PASS iff | Harness, observations, evidence; forbidden substitute and regression |
| --- | --- | --- |
| AC-01 / RC-01 | C-01/D-01: all account and task request callers use one transport owner with same-origin credentials, JSON body header and explicit 204/malformed-body result; two old request functions are absent. | Static import/call inventory plus focused browser/API cases at current commit; record H-01 result shape. A unit-only import check fails. Direct regression: auth and task requests. |
| AC-02 / RC-02 | C-01/M2: profile/login/logout, task empty/list/mutate and reload retain their prior visible outcome; 401, 204, server error body and network abort produce each caller's expected state/message without false success. | Playwright Chromium and API fault interception, including session expiry and zero-task account; logs and screenshot only where visible state changed. Mock-only helper proof fails. Direct regression: M1 auth/shell and M2 task flow. |
| AC-03 / RC-03 | D-10: existing npm run lint and npm run format:check pass for affected source/tests; focused Chromium cases pass on implementation commit. | Command logs with exit codes and changed-file inventory. Prior M2 logs are insufficient. |

## UI, evidence and stop

UI is behavior-preservation only: signed-out welcome/login and signed-in My Tasks empty/error/filled, desktop/mobile when affected by requests. Existing UI owner daily.js and task-client remain; no new page/visual token. Bind source signed-in shell and #tasks to AC-02 and a fresh Chromium observation; stable source comparison may cite M2 evidence. GO records actual caller→helper→UI path. Stop if the shared helper must own account/task policy or changes the server contract; route that to planning.

