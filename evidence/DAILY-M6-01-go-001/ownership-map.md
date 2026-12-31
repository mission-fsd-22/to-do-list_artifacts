# DAILY-M6-01 — owner, path, UI, and CSP proof map

- Planning evidence for [DAILY-M6-01](../../tickets/M6-structure-csp/DAILY-M6-01.md), code repository `https://github.com/mission-fsd-22/to-do-list` at `3e449d01d4c63d622acabe5e1617ec33c0473584`. Observed inventory: `rg --files src tests`, imports/URLs and sinks in `src`, `tests`, `package.json`, and `requirements/UI/daily-workspace-quill-v12.html`; M6 audit A-00–06/C-01–07/CSP-01–04, [M5 closeout](../../checkpoints/DAILY-M5/close-001.md), D-15/D-16 and M6 tickets 02–06. All new paths below are **proposed**, not implemented or probed. The prototype stays unchanged.
- One browser bootstrap, one route-varying shell, one Express composition, one disposable test lifecycle. No compatibility asset URL, SQL edit, new product behavior or CSP enforcement is authorized by this map. `C-02/03` remain conditional until 06 observes matching semantics. `R-M6-03` existing shared modules stay single-owner; `R-M6-04/05` account/task state and repository transaction/validation remain local.

## Production path ledger (AC-01)

The path is an owner target, not a prescribed filename. `04` and `05` may refine names while preserving the consumer and status probes here. An arrow with `+` means one existing module is split across the named owners; the old module is retired after all consumers move.

| Current path → proposed owner path | Current consumer / required update | Producer → successor |
| --- | --- | --- |
| `src/server.js` → retained | `npm start`, `npm run start:local`; `./config.js`, `./db.js`, `./app.js` imports change to platform/HTTP. | 05 → 06 |
| `src/migrate.js`, `src/migrations/001_accounts.sql`–`003_account_theme.sql` → retained | `npm start`, `npm run migrate`, `npm run migrate:local`; only config/DB imports change. `new URL('./migrations/${version}.sql', import.meta.url)` remains valid. | 05 → 06; SQL unchanged |
| `src/config.js`, `src/db.js` → `src/platform/config.js`, `src/platform/db.js` | Server/migrate, HTTP app, tests importing DB. | 05 → 06 |
| `src/app.js` → `src/http/app.js` + `src/http/routes/{account,task}.js` + `src/http/middleware/{session,origin}.js` | `server.js`; direct `createApp` imports in `tests/task-api-db.js`, `task-confirmation.spec.js`, `ui.spec.js`; health/static/route order and error handling retained. 02's Report-Only CSP owner enters here, then 05 relocates the same owner, 06 enforces. | 02 header → 05 composition → 06 |
| `src/auth.js`, `src/account-contract.js`, `src/account-repository.js` → `src/account/{auth,contract,repository}.js` | HTTP account/session routes; `tests/account-repository-faults.js`, `task-api-db.js` direct repository imports. | 05 → 06 |
| `src/task-contract.js`, `src/task-discovery.js`, `src/task-discovery-fields.js`, `src/task-repository.js` → `src/task/{contract,discovery,discovery-fields,repository}.js` | HTTP task routes; discovery↔fields and repository↔fields; `tests/task-contract-db.js` direct contract import. SQL text, parameters and transactions remain byte equivalent. | 05 → 06 |
| `src/ui/index.html` → retained static root | Five linked CSS URLs and `/account-client.js` module URL change with 04; a single new `/main.js` bootstrap. Direct route `sendFile` still resolves this file after 05 moves app. | 04 entry, 05 static → 06 |
| `src/ui/account-client.js` → `src/ui/main.js` + `src/ui/auth/client.js` + `src/ui/settings/client.js` | HTML module entry; imports of daily, task workspace, JSON transport, Settings result; tests intercepting `/account-client.js` retarget the one `/main.js` entry. Tests importing its `getTaskSelection` (used only by tests) should observe browser-visible selection instead of preserving a test-only production export. One session profile/generation/session-loss coordinator. | 04 → 06 |
| `src/ui/daily.js`, `src/ui/daily.css` → `src/ui/auth/view.js`, `src/ui/shell/view.js`, `src/ui/settings/view.js`, `src/ui/styles/tokens.css`, area styles | Auth markup, common shell/drawer/header/nav, Settings markup and theme tokens have distinct owners. Three `style=` attributes move to 02-owned CSS classes before 04 relocation. Five CSS links change to owned stylesheet URLs. | 02 styles → 04 views → 06 |
| `src/ui/settings-result.js` → `src/ui/settings/result.js` | Account/Settings and shell result status consumers retain one result contract. | 04 → 06 |
| `src/ui/task-client.js` → `src/ui/tasks/{workspace,routing,actions,api}.js` | `main.js` task coordinator; route/history/dirty guard separate from action/request; one session-loss callback, no duplicate route handler. | 04 → 06 |
| `src/ui/task-list.js`, `src/ui/task-list.css` → `src/ui/tasks/list/view.js`, `src/ui/tasks/list/styles.css` | Workspace; local calendar/rich content imports; CSS link. | 04 → 06 |
| `src/ui/task-discovery-ui.js`, `src/ui/task-discovery-ui.css` → `src/ui/tasks/discovery/view.js`, `src/ui/tasks/discovery/styles.css` | Workspace; CSS link. | 04 → 06 |
| `src/ui/task-editor.js`, `src/ui/task-editor.css` → `src/ui/tasks/editor/view.js`, `src/ui/tasks/editor/styles.css` | Workspace; local calendar/rich content, Quill load and CSS link. Read-only detail stays here unless 04 proves a separate consumer seam. | 04 → 06 |
| `src/ui/task-confirmation.js`, `src/ui/task-confirmation.css` → `src/ui/tasks/confirmation/view.js`, `src/ui/tasks/confirmation/styles.css` | Workspace; CSS link; `tests/task-confirmation.spec.js` browser import changes from `/task-confirmation.js`. | 04 → 06 |
| `src/ui/local-calendar.js`, `task-rich-content.js` → `src/ui/tasks/shared/{local-calendar,rich-content}.js` | Workspace/list/editor imports; `tests/ui.spec.js` browser import `/local-calendar.js` retargets. Rich content keeps Quill loader. | 04 → 06 |
| `src/ui/json-transport.js` → `src/ui/shared/json-transport.js` | Both auth/Settings and task API use one browser transport. | 04 → 06 |

### URL and runtime probes

`src/app.js:53–59,313–320` currently mounts `/vendor/quill` from `../node_modules/quill/dist/`, static `/` from `./ui/`, and serves `./ui/index.html` for direct task routes. Moving to `src/http/app.js` requires `../../node_modules/quill/dist/`, `../ui/`, and `../ui/index.html` relative to that module. 05 owns those filesystem resolutions; 04 owns actual HTML links and browser imports. `src/ui/task-rich-content.js:101–135` loads `/vendor/quill/quill.js` and `/vendor/quill/quill.snow.css`; both URLs stay stable and must return 200. `package.json` start/migrate commands stay on root entrypoints; 05 checks they still resolve. No SQL migration URL changes.

| Request after owner move | Expected status / consumer |
| --- | --- |
| `/`, `/new`, `/:id`, `/:id/edit` document | 200 HTML via one static/direct-route owner; an absent task ID still renders the app and then shows the existing unavailable state from API. `/health` stays its existing DB-dependent 200/503. |
| `/main.js`, each emitted module import, each new owned CSS link | 200 correct JavaScript/CSS content; browser executes one bootstrap. Check network failures as well as status. |
| `/vendor/quill/quill.js`, `/vendor/quill/quill.snow.css` | 200 same-origin from vendor mount; loaded editor and read-only detail still work. |
| Retired `/account-client.js`, `/daily.js`, `/daily.css`, `/task-client.js`, `/task-list.js`, `/task-list.css`, `/task-discovery-ui.js`, `/task-discovery-ui.css`, `/task-editor.js`, `/task-editor.css`, `/task-confirmation.js`, `/task-confirmation.css`, `/local-calendar.js`, `/task-rich-content.js`, `/json-transport.js`, `/settings-result.js` | 404 after 04; no alias and no browser/test import remains. Exact old module URLs are listed to prevent silent fallback. |
| Unknown `/api/*`, unknown dotted asset URL | Existing 404 JSON/fallback behavior; never HTML masquerading as a missing asset. |

Test callers: `tests/ui-live.spec.js` imports and intercepts `/account-client.js`; `tests/task-confirmation.spec.js` intercepts that URL and imports `/task-confirmation.js`; `tests/ui.spec.js` imports `/local-calendar.js`; direct Node imports of app, DB, repository and task contract are listed above. 03 owns splitting/fixture paths; 04/05 update only affected test imports after its handoff. 03's per-flow specs, source HTML path and `tests/task-contract-db.js` explicit migration read retain their test purpose. `test:db` command stays serial; no new production test export is introduced.

| Test path → proposed owner | Entrypoint / path consumer | Producer → successor |
| --- | --- | --- |
| `tests/db-integration.js` → same suite + `tests/fixtures/disposable-db.js` | `npm run test:db`; duplicate DB lifecycle extracted; existing assertions retained. | 03 → 05/06 |
| `tests/task-contract-db.js` → same suite + shared fixture | `npm run test:db`; `../src/task-contract.js` retargeted by 05, migration `001_accounts.sql` read stays. | 03 fixture, 05 import → 06 |
| `tests/task-api-db.js` → same suite + shared fixture | `npm run test:db`; `createApp`, `createDb`, `changeProfile` direct imports retargeted by 05. | 03 fixture, 05 imports → 06 |
| `tests/account-repository-faults.js` → retained | `npm run test:db`; direct repository import retargeted by 05; fault assertions retained. | 05 → 06 |
| `tests/ui-live.spec.js` → auth/Settings, discovery/list, task route/action and visual flow specs + shared fixture | `npm test`; source/current capture uses `requirements/UI/daily-workspace-quill-v12.html`; `/account-client.js` import/intercept retargeted by 04. | 03 split, 04 URL → 06 |
| `tests/ui.spec.js` → retained focused browser spec | `npm test`; `createApp` import retargeted by 05; `/local-calendar.js` import retargeted by 04; source path retained. | 04/05 → 06 |
| `tests/task-confirmation.spec.js` → retained focused browser spec | `npm test`; `createApp` import retargeted by 05; `/account-client.js` intercept and `/task-confirmation.js` import retargeted by 04. | 04/05 → 06 |
| `tests/health.spec.js` → retained | `npm test`; spawns `src/server.js`, so no entrypoint path change. | 05 → 06 |

## UI source region → owner → acceptance → proof (AC-02)

`requirements/UI/daily-workspace-quill-v12.html` in the code repository is a reference, not a data source. Its auth and shell DOM are on source line 36; source CSS tokens/layout and 700 px response are lines 1–34; source script/events are lines 37–60. M5's [integrated UI difference ledger](../../checkpoints/DAILY-M5-04/go-001.md#source--owner--acceptance--evidence-and-differences) is the authority for approved compact cards, route forms/detail and confirmation instead of prototype modal/demo data. All new captures use a comparable real-server state and an unchanged committed source/M5 baseline reference.

| Source region / state | Single implementation owner and shared dependency | Acceptance owner / bounded current observation |
| --- | --- | --- |
| `#welcome`, `#loginForm`, `#registerForm`, `#authError`; empty, input, validation, failed auth | 02 auth classes/tokens; 04 auth view/client and profile bootstrap | 02 computed margins and focused source/current 390/1440 capture; 04 copy, focus and flow in Chromium. Prototype demo notice, password rule and local storage are not production requirements. |
| `#sidebar`, `#nav`, `.mobile-bar`, `#drawerBackdrop`, header/profile/theme; closed/open drawer, collapsed desktop, Settings, light/dark | 02 shared CSS/token + 04 one shell view, consuming account state | 02 nav computed display and 700/701 mobile/desktop comparison; 04 focus/inert, theme, route/nav variation. Shared shell contract applies to list/new/detail/edit/Settings; list alone shows New per M5. |
| `#settings` profile/account/appearance/data; blank, valid/invalid, server result | 04 Settings view/client, consuming shell/session and result module | 04 real profile/theme/error and Settings capture at desktop/mobile; 02 only touched shared style. Prototype Export JSON has no approved application owner. |
| `#workspace`, `#stats`, `#search`, filter/sort popups, `#rangeError`, `#tasks`, `#pager`; empty/filled/selected, invalid range, page and theme | 04 task workspace + existing list/discovery owners, consuming shell/calendar; 06 conditional C-02/03 | 04 flow and representative 320/390/700/701/1280 captures for changed regions, with M5 card difference cited; 06 integrated sample and two-consumer check. |
| Prototype `#modal` task form/ribbon/Quill; M5 `/new`, `/:id`, `/:id/edit` and shared dirty/Delete dialog; valid/invalid, 401/404, asset error, cancel/confirm | 04 routing/action coordinator, editor and confirmation owners, consuming shell/Quill/transport | 04 direct route/Back/Forward, dirty/save/delete/Quill failure, desktop/mobile current capture; 02 Report-Only probe; 06 enforced CSP probe. M5 route/modal differences remain deliberate. |

## CSP probe plan and sink ownership (AC-03)

Audit candidate, **not policy approval**: `default-src 'none'; script-src 'self'; style-src-elem 'self'; style-src-attr 'none'; connect-src 'self'; img-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'`. 02 places a Report-Only header on document and direct route responses, records exact response header and `securitypolicyviolation` events (effective directive, blocked URI, document route, disposition), and keeps it in report mode for a relevant violation. 05 preserves the header owner while relocating app composition. 06 selects a tested final directive set, replaces report-only with one enforced header, checks zero relevant violations plus blocked forbidden inline/resource probes. No `unsafe-inline`/`unsafe-eval`; Trusted Types and HTTPS/device policy are outside this ticket set.

| Scenario / sink | Required observation and owner |
| --- | --- |
| Welcome → register/login, validation/error; shell list empty/filled, Settings profile/theme/drawer at 700/701 and desktop | 02 compares the two auth margins and nav `display:contents` after the three `style=` attributes in `daily.js:18–19,43` become CSS; log document header, CSS loads, violations and computed values. 06 repeats representative enforced path. |
| List/filter/popup/date range/pager; direct new/edit/detail, dirty and Delete confirm/cancel, 401/404 | 02 records header plus script/style/connect/HTML sink violations on real flow; 04 retains behavior; 06 records enforced path including API result. |
| Quill local load, bold/heading/list/checklist/divider, undo/redo, detail read-only and blocked asset | 02 logs both `/vendor/quill/` responses, rendered/editor behavior and directive violations; asset failure must block save with existing error. 06 repeats under enforcement. Audit Quill basic probe alone is insufficient. |
| `innerHTML` in `daily.js`, `task-client.js`, `task-editor.js`, `task-discovery-ui.js`, `task-confirmation.js`; API/task/user text | 02/04 inventory each changed sink: constant template only; user/API values use `textContent`, input properties or validated Delta. Probe adversarial title/profile/content; a clean CSP event log alone does not prove safe HTML handling. |

## Data boundary, independent edits and evidence budget (AC-04)

D-15 already confirms the existing `accounts` 1→many `sessions`, `accounts` 1→many owned `tasks`, and `accounts` 1→many last-modified `tasks` ERD, and **no proposed structure or query change** for M6. Existing `accounts.id`, `sessions.account_id`, `tasks.account_id`/`modified_by_account_id` remain the keys; server session determines account ownership. Profile read uses valid session→account; list/detail/discovery/mutations use `tasks.account_id` plus existing status/ID predicates, filters, order and paging. `src/migrations/001–003.sql`, production query text/parameters/transactions and test fixture SQL are unchanged. 03 may extract disposable setup, 05 may relocate repository files, and 06 may inspect browser predicates/styles; none may revise SQL under this map. No migration, production seed, query or fixture change is planned.

02 and 03 can edit independently: 02 owns production auth/shell style and Report-Only HTTP policy; 03 owns test fixture/spec structure. 04 and 05 can edit independently **after approved 03** if 02 has handed off CSS/header and these interface locks hold: 04 exclusively edits `src/ui/index.html`/browser assets, 05 exclusively edits HTTP static-root resolution and server/domain modules; both agree on `/main.js`, CSS URLs, unchanged `/vendor/quill/`, route documents/API shapes and 03's test fixture interface. Direct test imports/intercepts follow the producing owner; avoid simultaneous edits to one spec. 05 relocates 02's single CSP middleware/header owner without adding a second policy. 06 integrates after both owners pass. A conflict on shared file, API or static URL pauses parallel editing until the named owner resolves it; no new scope is inferred.

| Successor | Bounded command/capture budget; fresh vs reusable |
| --- | --- |
| 02 | `npm run lint`, `npm run format:check`, focused Chromium auth/shell/CSP; fresh computed-style, response and violation log, changed auth/shell captures. Reference unchanged source/M5 baselines by artifact commit/path/blob/original code SHA; no full matrix. |
| 03 | `npm run lint`, `npm run format:check`, serial `npm test`, `npm run test:db`; fresh test inventory/cleanup/first-use log; no screenshot unless capture path breaks. Preserve current-only capture mode and reference prior baseline objects. |
| 04 | 03 per-flow Chromium gate plus lint/format; fresh URL 200/404, route/state/sink observations and representative changed-region captures at mobile/desktop/700/701 as applicable. Reuse immutable source/M5 comparisons only. |
| 05 | `npm run test:db`, focused HTTP path probes, lint/format; fresh route/status, SQL/migration/fixture diff and first-use/account isolation. No UI gallery. |
| 06 | One committed SHA: lint, format check, serial Chromium and DB suites; fresh enforced header/event log, blocked probe, integrated path/status and representative mobile/desktop light/dark capture. Reference prior baselines; C-02/03 either focused two-consumer proof or documented keep-local. |

For each code checkpoint the evidence locator must identify command, exit, reviewed SHA, source region → owner → AC → current observation and deliberate M5 differences. No current-state claim can be made from an old image. This planning artifact itself runs no Playwright, DB, lint or screenshot matrix.
