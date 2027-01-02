# DAILY-M3-04 integrated gate matrix

Code `7b23f962f5433f7557a08aeaa7e66779ab4e2ca6` (no code changes for this verification gate). Chromium 1.66.1 on Windows, light theme; desktop 1440×900, mobile 390×844. Source `requirements/UI/daily-workspace-quill-v12.html`, SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`. All source/application pairs and application captures in this directory were freshly captured on this code commit. The application used disposable MySQL accounts; the source used its in-memory demo account for matched visual states.

## API and MySQL expected → actual

`npm run test:db` passed on this commit. The assertions in `tests/task-api-db.js` use HTTP requests and SQL inspection. IDs below are stable fixture titles; generated database IDs differ per disposable run.

| Case | Expected | Actual asserted |
| --- | --- | --- |
| Fresh owner, `page=99` | `tasks:[]`, five counts 0, `total:0`, effective page 1, size 10; first created task appears | Exact JSON, then first task and corrected page asserted; pass |
| Eight-row matrix, local day March 8 | Today 2, Upcoming 4, To Do 7, Completed 1, Overdue 2; `total:8` | Exact count object and total asserted; pass |
| Same rows, local day March 9 | Today 1, Upcoming 3, To Do 7, Completed 1, Overdue 3 | Exact count object asserted; pass |
| March 8 views / overlap | Today: Plan launch, Mail draft; Upcoming: Plan launch, Plan travel, Call team, Anomalous row; Overdue: File taxes, Anomalous row; Completed: File archive | Exact title sets and totals 2/4/2/1 asserted; pass |
| Search, priority, dates | Literal `%`/`_`, title case folding, HIGH + plan total 1, DATE range bounds and null exclusion | HTTP result/total assertions for each; pass |
| UTC timestamp day bounds | Spring March 8 `[05:00Z, next 04:00Z)` returns T1/T2; fall November 1 `[04:00Z, next 05:00Z)` returns F1/F2; null excluded | Exact title sets and total 2 for completed/created/modified fields asserted; pass |
| 53 equal-time rows | 10/25/50 sizes, last page 3 rows, out-of-range page corrected, tie order Row 03/02/01 | `total:53`, effective pages 6/3/2 and final IDs asserted; pass |
| Sort and consistent snapshot | Asc/desc start/priority/title, null last, id tie break; concurrent insert excluded from one read snapshot | Sort values and IDs asserted; snapshot counts/total 53 and 3 page rows, subsequent read 54; pass |
| Ownership and invalid input | Session owner only; foreign/unknown account criterion denied, invalid view/search/filter/sort/date/page rejected, unauthenticated denied | Two account and invalid HTTP response matrix asserted; pass |

The default no-criterion GET retains the M2 `{tasks}` shape. `db.log` also records account/session, task CRUD/Delta, faulted writes, migration graph and empty migration. The test creates disposable MySQL data directories, runs migrations 001/002, and removes them in `finally`; there is no production seed.

## Source → owner → acceptance → fresh Chromium evidence

| Source fragment and owner | Acceptance and observed interaction | Captures / assertions |
| --- | --- | --- |
| `#stats`, `.filter-card`, `quickFilters`, `matches`, `#overviewToggle` → `task-discovery-ui.js`/CSS | UI-M3-01 / RC-02: five 0 cards on clean account; 54 unfiltered rows keep full counts across page sizes; active card and mobile collapse states | `discovery-source-desktop-empty.png` ↔ `discovery-desktop-empty.png`, `discovery-source-mobile-empty.png` ↔ `discovery-mobile-empty.png`, `discovery-desktop-filled.png`, `discovery-mobile-filled.png`; live UI assertions for counts and ARIA |
| `#search`, `#filterToggle/#filterPopup`, `#sortToggle/#sortPopup`, `#activeFilters`, `syncFilterDraft` → M3 UI + `task-client.js` | UI-M3-02 / RC-02: live API search/filter/sort, active labels, reverse-range validation, reset, Apply/Close/outside/Escape and focus; 400/503 preserve rows, 401 signs out, stale response ignored | `discovery-source-mobile-empty-popup.png` ↔ `discovery-mobile-empty-popup.png`, `discovery-mobile-popup.png`, `discovery-400-preserved.png`; `tests/ui-live.spec.js` discovery tests |
| `#tasks`, `.task-table`, `renderTable`, `#pager`, `renderPager` → `task-list.js` rows, M3 pager + `task-client.js` reload | UI-M3-03 / RC-02/03: empty text and 1/1; one real task; 10/25/50 page sizes, prev/next, corrected page after deletion, horizontal mobile scroll; M2 edit/status/checklist/delete persist | `discovery-source-desktop-one.png` ↔ `discovery-desktop-one.png`, empty pair above, `discovery-desktop-one-filtered.png`, filled captures, `live.log` and `chromium-rerun.log` |

Visual inspection of the paired desktop empty and mobile popup captures: card grid, spacing, typography, labels, toolbar, popup placement, empty text and pager follow the source at matching states. Intentional differences: source demo profile/Settings versus session-backed account shell; MySQL owner-scoped server filtering/paging versus source `localStorage` and browser filtering; UTC timestamp bounds and deterministic sort follow approved H-M3-01/02. Settings, dark theme, Delete All and LAN are M4/M5 scope. Source file remained unchanged.

## Gate commands and initial attempt

| Command | Result / locator |
| --- | --- |
| `npm run lint` | exit 0, `lint.log`; ESLint 10.17.0, `src`, `tests`, Playwright and ESLint config |
| `npm run format:check` | exit 0, `format.log`; Prettier 3.10.3, same configured source scope |
| `npm run test:db` | exit 0, `db.log`; MySQL/API integration and disposable fixture cleanup |
| `npx playwright test tests/ui-live.spec.js --project=chromium` | 10/10, exit 0, `live.log` |
| `npm test` | first attempt: 22 passed, 9 did not run after `beforeAll` MySQL initialization hit 30-second hook timeout (`chromium.log`); repeat with no other heavy process: 32/32, exit 0 (`chromium-rerun.log`) |

The first attempt did not establish a product regression: its failure occurred before the live browser tests started. The focused live run and full repeat both passed without source changes. All four required gate commands have passing current-code runs. The first attempt remains retained for review.
