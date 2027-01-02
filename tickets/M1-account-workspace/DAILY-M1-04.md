# DAILY-M1-04 — integrated account UI and empty My Tasks

- State: `approved`; batch 3; trace: M1-P04, REQ-01/06/12.
- Workflow review: [CK-001](../../feedback/DAILY-M1-04-ck-001.md) returned `PASS` for GO checkpoint [`go-001`](../../checkpoints/DAILY-M1-04/go-001.md), reviewing code commit `9d0f0481ef729a787264a20d3cc5867b5fc4b04a`. Approval changes no acceptance criteria.
- Code repository/commit used for planning: `https://github.com/mission-fsd-22/to-do-list` at `e768fb8a670628b377555edbdf3bf6f739e4fa03`.
- Authority: [M1 P04](../../contexts/implementation/milestones/M1-account-workspace.md), [D-01/D-02/D-03](../../contexts/implementation/decisions.md), [verification](../../contexts/implementation/verification.md), `AGENTS.md`, source HTML SHA-256 in set index.
- Dependencies: 02 `H-03` UI, 03 `H-04` real API/session, 01 `H-02` checks. Successor: 05 via `H-05`. Activation: `active-in-this-ticket`. Legacy: `forbidden`; SQL: `ephemeral-test-setup` only for browser test accounts.

## Outcome, scope and ownership

Bind the auth card and signed-in shell owned by 02 to 03's live API. Browser actions navigate welcome → register → login → workspace, reload an existing session, render the session profile, show the browser-local day/date, and sign out via the scoped shell action. Invalid/duplicate credentials and backend failures render useful errors in `#authError` without opening workspace. The authenticated empty My Tasks view uses the same 02 layout; no task controls or sample data are activated. Do not add Settings, theme, task feature, localStorage account state, or export.

Source mapping: line 36 auth forms, shell, `#workspace/#tasks/#heading`; CSS lines 2, 31–35 and responsive 700px; JS `authView`, submit, render, drawer and logout behavior on lines 37, 50–53, 63. The source's localStorage/demo account mechanism is replaced with backend calls. The source's Settings-only Keluar becomes the 02 shell sign-out action. Record both deliberate differences in the UI comparison. 02 remains owner of shared tokens/card/shell; 04 owns browser integration and per-page error/loading/session states, with no copied shell implementation.

## Entrypoint, endpoint, handoff and use path

- `UP-04`: browser document route and user actions → 02 view/controller → 03 `H-04` HTTP API with cookie → visible signed-in empty workspace or signed-out auth state. Registration sends `{name,email,jobTitle,password,confirmation}`; login sends `{email,password}`; session probe has no browser-supplied account ID. Inputs are untrusted; errors are rendered as text. Authenticated profile response supplies `{id,email,name,jobTitle}`; only name/jobTitle and local date are shown in scoped shell. An absent/expired session returns welcome/login state, not stale profile.
- `H-05`: integrated route, test identity factory/cleanup and current-code Playwright observations → 05 gate review. Browser tests use isolated MySQL accounts created/removed through approved test setup, not production seeds. No new persistent schema.

## Empty state, true path and readiness

`ES-04`: first visitor without cookie sees welcome and no shell. New account with zero tasks sees only My Tasks heading, date, profile and source-consistent empty space; task data is absent. Reload with valid session restores the same account; sign-out or invalid session clears profile and blocks workspace even on browser back/reload. Server identity is the single operational path; remove any 02 temporary fixture from production composition and do not retain a fallback to demo data. `SR-03` (`implement-now`, D-01/D-02; ASVS browser/session/output): no trusted browser ID or secret storage, text-only error/profile rendering, signed-out gate. Drawer focus/keyboard remains the 02 shared contract. Frontend review gate applies to hierarchy, state semantics, responsive transformation and source visual comparison within M1 only.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, observations, evidence and forbidden substitute |
| --- | --- | --- |
| AC-01 / RC-01 | M1/Project: browser can register, then login, reload into same profile, sign out and lose workspace access. | Fresh Playwright Chromium flow through live server/MySQL, including back/reload and new browser session; observe DB account/profile. Static fixture or mocked API fails. |
| AC-02 / RC-02 | D-01: two accounts display only their own names/job titles; absent/expired session and bad credentials never display prior profile. | Two isolated browser contexts, stale/invalid cookie, duplicate/validation/backend error scenarios. A screenshot alone is insufficient. |
| AC-03 / RC-03 | D-02/AGENTS: auth states and empty shell match scoped source at desktop/mobile, including drawer, focus, date and intentional differences. | Fresh current-code Playwright screenshots/DOM interaction on recorded viewports with source comparison: expected/actual/diff and deviation rationale. Do not compare unequal data states or edit source. |
| AC-04 / RC-04 | M1 exclusion: My Tasks shows no task controls, Settings or demo account; sign-out is reachable from shell. | Chromium interaction/DOM assertions; test no task action is offered. A hidden but executable task control fails. |
| AC-05 / RC-05 | D-03/H-05: production route uses 02/03 contracts, fixture fallback is removed, changed code passes lint/format and scoped Playwright checks. | Trace caller to HTTP/DB and UI effect; command outputs, fixture cleanup and source map. Unit-only integration claim fails. |

Direct regression: 02 auth/card/shell visuals, drawer, 03 session and owner separation. A stable source baseline can be cited by immutable artifact identity; all implementation observations are fresh at 04 code revision. If 03's API contract must change materially, refresh the dependency rather than invent a client compatibility path.
