# DAILY-M6 — module ownership and CSP

- Status: `ready`; artifact revision 2; selected [M6](../../contexts/implementation/milestones/M6-structure-csp.md), packages P01–P06. Source-code baseline: `3e449d01d4c63d622acabe5e1617ec33c0473584` (M5 integrated closeout). Lifecycle update for 05 is bound to code commit `ce03a0dc454992ea12ebf026f128d0c98e224408`; lifecycle update for 06 is bound to code commit `6fa015827d2ee87e5791ffb1ef4a94aab5bcf645` and [GO-001](../../checkpoints/DAILY-M6-06/go-001.md); CK review [CK-001](../../feedback/DAILY-M6-06-ck-001.md). This set plans work; it does not approve implementation.
- Authority: [Project v4](../../contexts/project/project-v4.md), [Stack v4](../../contexts/stack/stack-v4.md), [Implementation v22](../../contexts/implementation/index.md), [architecture](../../contexts/implementation/architecture.md), [D-15/D-16](../../contexts/implementation/decisions.md), [M6 audit](../../evidence/DAILY-M6-audit/baseline.md), [M5 closeout](../../checkpoints/DAILY-M5/close-001.md), code `AGENTS.md`, and `requirements/UI/daily-workspace-quill-v12.html`. D-15 records prior explicit confirmation of the existing schema/ERD and **unchanged** SQL/query boundary for P05. Any material SQL, fixture SQL, structure, filter, order, projection, or transaction change requires renewed display and confirmation before its ticket is finalized or code changed. D-16 remains a candidate policy: P02 must prove and refine it before P06 enforces.
- Quality authority: D-10 and Stack v4; existing `npm run lint`, `npm run format:check`, `npm test` (Chromium), `npm run test:db` (disposable MySQL). No setup ticket or new formatter/linter policy. Test runs sharing a DB are serial.

## Registry and order

| Ticket | Single owner and outcome | State | Direct dependency | Batch |
| --- | --- | --- | --- | --- |
| [DAILY-M6-01](DAILY-M6-01.md) | Planning: freeze owner/path/UI/CSP probe map | approved | M5 closeout, audit | 1 |
| [DAILY-M6-02](DAILY-M6-02.md) | Auth/shell style owner + HTTP Report-Only CSP | approved | 01 | 2; parallel-safe with 03 |
| [DAILY-M6-03](DAILY-M6-03.md) | Test fixture/spec owner: disposable gate by flow | approved | 01 | 2; parallel-safe with 02, serial DB execution |
| [DAILY-M6-04](DAILY-M6-04.md) | Browser composition/route/action owner | approved | 01, 03, 02 CSS handoff if shared files touched | 3; parallel-safe with 05 after interface map |
| [DAILY-M6-05](DAILY-M6-05.md) | HTTP/account/task/platform owner; unchanged repository SQL | approved | 01, 03, D-15 | 3; parallel-safe with 04 except shared static/interface files |
| [DAILY-M6-06](DAILY-M6-06.md) | Enforced CSP and current-commit integration gate | approved | 02, 04, 05; consumes 03 | 4 |

01 is a bounded planning gate required by M6-P01; it does not repeat GO/CK code proof. 02 owns the three style attributes and Report-Only policy; 03 owns only test infrastructure; 04 owns browser behavior; 05 owns server composition/data file relocation; 06 owns enforcement and integrated proof. Each has a distinct failure boundary. No repair ticket is preallocated. An active owner absorbs a scoped finding when possible; a later separate repair must justify its distinct authority and extra validation cost.

## Entrypoint, endpoint and handoff graph

| ID | Expected use path and handoff | Activation |
| --- | --- | --- |
| H-M6-01 / UP-M6-01 | Audit + M5 evidence → owner/path/state/probe matrix → 02–06 implementation contracts. | not-applicable: planning only |
| H-M6-02 / UP-M6-02 | Express document response → Report-Only header; auth/shell CSS classes → rendered browser and violation ledger → 06 policy candidate. | active-in-this-ticket for report mode; enforcement in 06 |
| H-M6-03 / UP-M6-03 | Test command → disposable DB/server fixture → same scenario results and cleanup → per-owner gates for 04/05/06. | active-in-this-ticket in test composition |
| H-M6-04 / UP-M6-04 | `ui/index.html` one bootstrap → auth/shell/Settings/task workspace → account-owned API result and route UI → user, 06. | active-in-this-ticket |
| H-M6-05 / UP-M6-05 | `server.js`/`migrate.js` → composed Express/domain routes → existing account/task repository operations and HTTP responses → browser, 06. | active-in-this-ticket |
| H-M6-06 / UP-M6-06 | HTTP document response → enforced CSP; integrated browser/API/DB/quality gates → CK and M7-P03. | active-in-this-ticket for CSP; evidence-only for integration |

Handoffs carry existing session-derived account identity, task IDs, validated Delta, HTTP status/error shapes and unchanged task results. Browser inputs remain untrusted. No dormant compatibility bootstrap, duplicate router, old asset URL alias, test-only production export, or alternate persistence path is authorized.

## Existing data boundary — D-15 confirmed

**Existing**: `accounts(id BIGINT UNSIGNED PK, email_normalized VARCHAR(320) UNIQUE, name/job_title VARCHAR(160), password_hash VARCHAR(255), theme ENUM('light','dark'), created_at/updated_at TIMESTAMP(3))`; `sessions(id BIGINT UNSIGNED PK, token_hash BINARY(32) UNIQUE, account_id BIGINT UNSIGNED FK, expires_at/created_at TIMESTAMP(3), revoked_at TIMESTAMP(3) NULL)`; `tasks(id BIGINT UNSIGNED PK, account_id/modified_by_account_id BIGINT UNSIGNED FK, title VARCHAR(255), priority ENUM('LOW','MEDIUM','HIGH'), status ENUM('TODO','DONE'), start_date/due_date DATE NULL, content JSON, created_at/updated_at TIMESTAMP(3), completed_at TIMESTAMP(3) NULL, INDEX(account_id,updated_at,id))`; `schema_migrations(version VARCHAR(100) PK, applied_at TIMESTAMP(3))`. Sources: `src/migrations/001_accounts.sql`–`003_account_theme.sql`.

```mermaid
erDiagram
  accounts ||--o{ sessions : owns
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : last_modified_by
```

**Proposed structure and query changes: none.** P05 may relocate repository files only with byte-equivalent SQL and preserved transaction/filter/sort/paging/owner/status/delete semantics. Profile uses valid session→account; task/detail/discovery reads and mutations use `tasks.account_id` from the server session, including D-12/D-13 selected actions. P03 may reorganize test setup without changing fixture SQL. Intended migration and production-data changes: none. Test data is ephemeral and cleaned by the disposable harness.

## UI ownership and evidence trace

| Source region → implementation owner | State/variant covered by owner acceptance | Proof owner |
| --- | --- | --- |
| Source welcome/register/login; `daily.js/css` → 02 auth classes; 04 auth view/client | Empty/input/validation/error, 390 and 1440; focus and copy | 02 style equivalence; 04 flow equivalence |
| Source My Tasks/Settings shell/sidebar/header/profile/drawer/theme; M5 list-only New variant → 04 shell + Settings; 02 shared style tokens | 700/701 breakpoint, light/dark, list/new/detail/edit/Settings variants, drawer focus/inert | 02 touched CSS; 04 route/UI state |
| Source list/filter plus approved M5 cards → 04 task list/discovery owner, shared shell dependency | Empty/filled/selected, popup/range invalid/pager, responsive and theme | 04 changed browser path; 06 integration sample |
| Source editor/detail/dialog plus approved M5 routes → 04 editor/confirmation owner | New/edit/detail, dirty, validation, Quill asset failure, 401/404, cancel/confirm | 04 route/behavior; 06 CSP integration |

The source HTML remains unchanged. M5 approved card/route differences are intentional and cited from M5; no source recapture is needed for unchanged comparison material. The owner checkpoint records `source region → file/component → AC → current observation`, and only the region it changed. 06 checks an integrated representative path rather than copying every owner's visual matrix.

## Evidence budget and execution rule

Each code ticket records the exact code SHA, command, exit result, failed scenario if any, and a short evidence locator. GO executes required checks for its changed boundary; CK reviews the same committed revision and focused artifacts, rerunning only for a concrete gap. `npm run lint` and `npm run format:check` are separate rows with their existing configuration and changed-file report. Full `npm test` and `npm run test:db` run at 03 (harness change) and 06 (integration), plus at 04/05 only where their direct contract requires the relevant suite; do not run the full screenshot matrix after every move. Browser comparisons use paired source/M5 committed baseline objects and **fresh current-revision captures only for changed regions and representative breakpoints/states**. A capture of an unchanged historical baseline may be referenced by artifact commit/path/blob and its original code SHA; it is never described as a current observation. Test capture mode must allow current-only output. Source/current comparison and intentional M5 differences remain explicit. P06 requires a new enforced-policy violation log and current-commit smoke captures. No screenshot Cartesian product of every route × width × theme × state.

## Reuse decisions and readiness

| ID / code kind | Evidence and semantic decision | Owner / consumers |
| --- | --- | --- |
| R-M6-01 `integration-adapter`, extract-shared | Repeated disposable MySQL lifecycle in four test files (audit C-01); identical setup/cleanup authority, no SQL redesign. | 03 test fixture → DB/Chromium specs |
| R-M6-02 `ui-region`, reuse-existing | One shell/nav/drawer/header across list/new/detail/edit/Settings, with list-only New and route active-state variants (A-03, M5). | 04 shell → each route; 02 style class consumer |
| R-M6-03 `integration-adapter`, reuse-existing | `json-transport.js` shared by account/task; `local-calendar.js`, `task-rich-content.js`, `settings-result.js`, server `task-discovery-fields.js` have accepted consumers (C-04). | 04/05 preserve owners |
| R-M6-04 `state-workflow`, keep-local | Account/session and task draft/selection handle 401 through one session-loss callback, but different lifecycle/error state (C-07). | 04 each domain; no generic mutation manager |
| R-M6-05 `data-access`, keep-local | Account/task rollback and server/browser Delta/date checks cross transaction/trust boundaries (C-05/06). | 05 repository domains; 04 browser guards |
| R-M6-06 `transform` / `style-role`, conditional extract-shared | Overdue predicate/calendar and badge semantic role have two actual UI consumers (C-02/03); 06 verifies matching semantics before focused extraction, retaining local formatting differences. | 06 producer → card/detail consumers |

Security readiness: SR-M6-01 `implement-now` keeps session-derived owner and same-origin mutation checks through 04/05; SR-M6-02 `implement-now` proves no user value enters HTML string sinks during 04/06; SR-M6-03 `implement-now` uses Report-Only then enforce without unsafe source in 02/06; SR-M6-04 `preserve-seam` keeps HTTP policy owner and local Quill assets; Trusted Types and HTTPS/device policy remain deferred to separate authority/M7. Frontend mode: established Daily visual contract, refactor existing UI; preserve source and M5 approved variants with scoped rendered comparison. No planning blocker remains within D-15; changing that boundary stops 05.

Next eligible: 01. Once its map is accepted, 02 and 03 may proceed separately. 04 and 05 begin after 03's gate and their listed handoffs; coordinate static paths before parallel edits. 06 consumes their approved outputs; M7-P03 receives 06 only after M6 closeout.
