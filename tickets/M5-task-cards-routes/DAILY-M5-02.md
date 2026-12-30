# DAILY-M5-02 — compact cards and visible-page selection

- State: `awaiting_review`; batch 1; M5-P02; code repository `https://github.com/mission-fsd-22/to-do-list`, baseline `703343e3e552ed944153b86adeb163430e388c3b`.
- Workflow status sync: [GO-001](../../checkpoints/DAILY-M5-02/go-001.md) targets code commit `13841063290291ad0b1323576e3466c6ad265d4c`. This metadata update leaves the frozen scope and acceptance criteria unchanged.
- Authority: [set](README.md), [M5](../../contexts/implementation/milestones/M5-task-cards-routes.md), D-11, P01 closure, Project v4, Stack v4, source HTML and AGENTS.md. Dependencies: M4.1 closeout/P01. Successors: 03B card navigation; 03C selection actions; 04 gate.
- Activation: `active-in-this-ticket` for cards/check state. RD-M5-01/03/05/06. Legacy: `forbidden`. SQL: `not-applicable` (existing list read only). Empty: ES-M5-02.

## Outcome and exact scope

Replace `src/ui/task-list.js/.css` table and expanded rich preview with 252 px compact priority cards; `task-discovery-ui.js/.css` owns Check all/Uncheck all inside `#activeFilters` and search width adjustment. `daily.css` retains shell/theme token ownership and header New color. A card has nonshrinking 16 px selection checkbox, right-aligned conditional Overdue → To Do/Done → priority badges (10 px tightened fit), compact unlabeled start/due row, two-line title, safe inert three-line Delta text excerpt and right-aligned relative modified footer. Priority fills in D-11, both themes. At 390 px two columns and multiple rows; 320 px may use one column; no page horizontal overflow. No contextual Done/Delete control until 03C; no card navigation until 03B. Preserve five quick filters, mobile overview toggle, search/filter/sort/pager, shell, drawer, Settings. Do not change query/projection.

## Entrypoint, endpoint, handoff and use path

Entrypoint: `daily.js`/`task-client.js` authenticated workspace passes current list result `{tasks,counts,page,filters}` from existing GET `/api/tasks` into list/discovery; task fields include server task ID, title, priority/status, dates, validated Delta and `updatedAt`. Server result is account-scoped but Delta/text is untrusted for rendering. Empty/error/401 remain distinguishable. Endpoint: `/` renders live cards and check state; toggling a checkbox or Check/Uncheck changes only visible-page selected IDs, no task mutation. `H-M5-02`: `{visibleTaskIds:string[], selectedTaskIds:string[], queryIdentity, page}` to 03C and card ID to 03B; selection resets when query/page/session changes; no stored identity. `UP-M5-02`: authenticated shell → current list API → task-client/discovery → task-list cards and selection → user; later 03B/03C consume IDs. GO proves actual browser path, not component-only tests.

True path: existing account-owned list query → compact cards. Retire table, horizontal scroll, expandable/interactive Quill preview, direct completion checkbox and editor-modal callback from list; no fallback. `ES-M5-02`: new account/empty or filtered-empty renders source empty message/pager and no selectable IDs; Check/Uncheck is harmless/disabled; first returned page enables selection. No seed or hidden task. Calendar uses existing device-local day owner; future/invalid modified timestamp has neutral fallback, relative labels refresh at least once per minute while visible.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, evidence, forbidden substitute and regression |
| --- | --- | --- |
| AC-01 / RC-01 | D-11/P01: real account-owned tasks render fixed cards with ordered badges, priority fills, dates, two-line title, inert three-line excerpt, relative footer and To Do strike-through/Overdue rule | Playwright Chromium with valid 255-character title, 30k Delta, TODO/DONE, overdue/today/null dates, invalid/future timestamp display cases, 320/390/700/1280 light/dark screenshot and measured overflow/contrast; compare P01 and source. Static preview alone forbidden; no inline checklist action or script execution. |
| AC-02 / RC-02 | D-11/D-07: visible-page Check all/Uncheck all and individual checkboxes select only current cards, never status; query/page/session clears selection; empty/filtered-empty safe | Chromium live API with mixed statuses, filter/page/size changes and 401; check IDs, counts, status API unchanged and focus; no UI-only sample data. Discovery regressions. |
| AC-03 / RC-03 | D-11/P01: source Task overview toggle and five filters, search/filter/sort/pager, mobile drawer, header New and theme shell remain usable; search shares row with filter control where reviewed | Chromium desktop/mobile both themes, toggle 320/390/700 vs 701/1280, popups, keyboard focus, shell screenshot pair; no copied shell. |
| AC-04 / RC-04 | D-10: affected code passes existing lint/format and focused Chromium checks; source→owner→AC→evidence/difference ledger names card and source-table departures | `npm run lint`, `npm run format:check`, focused `npm test`; GO records code SHA, commands, screenshots, selectors and deliberate diffs. Preview/P01 measurements do not replace live proof. |

## Security and UI readiness; validation stop

SR-M5-02 (`implement-now`): Delta-derived excerpt uses safe text/noninteractive nodes; even checklist/image/link/embed content cannot execute or toggle from the card (RC-01). SR-M5-03 (`preserve-seam`): 401 clears selected/account state; no localStorage (RC-02). Existing shell and source `#stats/#overviewToggle/#activeFilters/#pager` own common visual contract; card is the approved variation. GO/CK compare desktop/mobile source on matching state and P01 card captures. Stop if current list lacks required fields and a new projection/query would be needed: D-12 reapproval first.
