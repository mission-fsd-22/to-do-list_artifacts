# DAILY-M1-02 — source-faithful access UI and empty workspace shell

- State: `approved`; batch 1; trace: M1-P02, REQ-01/06.
- Code repository/commit used for planning: `https://github.com/mission-fsd-22/to-do-list` at `e768fb8a670628b377555edbdf3bf6f739e4fa03`.
- Authority: [M1 P02 and UI map](../../contexts/implementation/milestones/M1-account-workspace.md), [D-02/D-03](../../contexts/implementation/decisions.md), repository `AGENTS.md`, source HTML `requirements/UI/daily-workspace-quill-v12.html` (SHA-256 in set index).
- Dependencies: none, parallel-safe with 01. Successor: 04 through `H-03`; 01 quality command output must be consumed when it becomes available. Activation: `preparation-only` for account/profile data; 04 is immediate activator. Legacy: `forbidden`. SQL and data empty state: not applicable; UI empty state below.

## Outcome, scope and owner map

Own the scoped light visual tokens, shared auth card frame and three view variants, and shared signed-in shell including desktop sidebar, mobile bar/drawer, header and My Tasks empty region. Source lines 2, 31–36 govern DOM hierarchy, spacing, colors, typography and breakpoint 700px; JS lines 50–53 govern drawer focus/Escape. Owner modules/pages are chosen during GO and recorded in its checkpoint; 04 consumes their public state/action interfaces. Use isolated visual state inputs only: `view = welcome | login | register | workspace`, `profile = {name, jobTitle} | null`, `error = string | null`, clock date. Input is test/UI state, never claimed identity. Outputs are rendered views and named UI actions; 04 binds them to backend.

`#welcome`, `#loginForm`, `#registerForm`, `#authError` → auth owner. `aside/#nav/.mobile-bar/main header` → shell owner. `#workspace/#tasks/#heading` → empty My Tasks owner. Shared card/token/nav contracts are `RD-01`–`RD-03`; auth form validation remains distinct from server trust boundary (`RD-04`). No task table, overview, search, filters, pager, New task, Settings, dark theme or editor. The source puts `Keluar` in Settings; provide a scoped shell sign-out action whose click becomes real in 04, and record its visual difference. Do not expose task controls with fake handlers.

## Entrypoint, endpoint, handoff and use path

- `UP-02`: browser document/route composition → static view controller with the above inputs → visible welcome/login/register or signed-in empty shell on desktop/mobile. Local field validation and navigation should respond, but no registration/login success is simulated.
- `H-03`: 02 components/styles/state contract → 04 browser composition; required data: authenticated profile name/job title and local browser date, auth errors; required actions: select auth view, submit register/login, sign out, open/close drawer. No session token or fake account crosses the handoff. 04 replaces temporary visual state with 03 API responses and proves it.

## Initial state, visual and security contracts

Signed-out initial view is welcome; auth forms can be empty, invalid or display a server error slot. Workspace appears only under an explicitly supplied authenticated visual fixture in 02; 04 enforces this from the session. My Tasks has no sample tasks. Source JS line 40 renders `No tasks match the current filters.` for zero rows; use that exact text if an empty message is shown, or document its omission as an intentional difference because M1 has no filters. The date uses browser-local display per M1, without deciding future Today/Overdue rules. `SR-03` preserve seam: rendered profile/error strings are text, no HTML injection or browser-local identity authority. Frontend awareness uses the prototype as the project visual contract; `VIS-001/002/008/009/010/011` are checked only for scoped regions. Dark theme is deferred by M1 exclusion.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, observations, evidence and forbidden substitute |
| --- | --- | --- |
| AC-01 / RC-01 | D-02: welcome, login and register retain source hierarchy, text and fields; empty/invalid/error views remain legible at desktop and mobile. | Playwright Chromium static state captures at recorded desktop/mobile viewports against source same state; DOM assertions for labels/navigation/focus/error; record expected/actual/diff. Generic screenshot alone is insufficient. |
| AC-02 / RC-02 | D-02: shared shell shows source sidebar/header/profile/date roles and transforms to mobile drawer at 700px. | Chromium capture above/below breakpoint; keyboard open, Tab trap, Escape/backdrop close, focus return, reduced-motion observation. A squeezed desktop layout fails. |
| AC-03 / RC-03 | M1 exclusion: My Tasks empty region has no task data or working-looking task/Settings controls; signed-out state hides shell. | DOM and screenshot assertions for both states; record intentional omissions and shell Keluar difference. A demo account, localStorage identity or fake click path fails. |
| AC-04 / RC-04 | D-03 and H-03: scoped UI state/action interface is documented for 04; changed HTML/CSS/JS passes format, JS lint and relevant Chromium checks. | Source-map and handoff in GO checkpoint; execute 01 commands once available. A one-off page copy with no consuming contract fails. |

Current implementation screenshots must be captured at 02's code revision. Stable source captures may be cited by immutable artifact commit/path/blob SHA if identical to the unchanged source/hash; no recapture solely for a later consumer. Direct regression: auth view transitions and responsive shell. If the static visual fixture is mistaken for production account state, this ticket fails.
