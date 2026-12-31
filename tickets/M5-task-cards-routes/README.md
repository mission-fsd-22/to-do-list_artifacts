# DAILY-M5 — compact cards and task routes

- Status: `achieved` after [M5 closeout](../../checkpoints/DAILY-M5/close-001.md); all six tickets below are approved. Artifact revision 1; selected milestone [M5](../../contexts/implementation/milestones/M5-task-cards-routes.md), source-code repository `https://github.com/mission-fsd-22/to-do-list`, planning baseline `703343e3e552ed944153b86adeb163430e388c3b`, integrated reviewed commit `3e449d01d4c63d622acabe5e1617ec33c0473584`.
- Authority: [Project v4](../../contexts/project/project-v4.md), [Stack v4](../../contexts/stack/stack-v4.md), [Implementation v20](../../contexts/implementation/index.md), [D-11/12/13/14](../../contexts/implementation/decisions.md), [M5 component boundary](../../contexts/implementation/m5-component-boundary.md), [P01 closure](../../evidence/M5-P01-preview-fit/closure.md), [M4.1 closeout](../../checkpoints/DAILY-M4-1/close-001.md), `requirements/UI/daily-workspace-quill-v12.html` and `AGENTS.md` in the code repository. P01 was a closed planning gate, not a code ticket. D-12 and D-13 record prior explicit user approval of the displayed schema, ERD and exact query scope; no renewed approval is needed while that scope stays fixed. D-14 records the 03B/03C modal handoff correction without changing that query scope.
- D-10 quality authority: existing `npm run lint` (ESLint 10.17.0), `npm run format:check` (Prettier 3.10.3), `npm test` (Playwright 1.66.1 Chromium) and `npm run test:db` disposable MySQL/API harness. Each code ticket proves its changed scope; 04 proves the integrated path. No new tooling setup ticket.

## Registry and order

| Ticket | Owner and distinct outcome | State | Direct dependency | Batch |
| --- | --- | --- | --- | --- |
| [DAILY-M5-02](DAILY-M5-02.md) | `task-list`/discovery: cards and visible-page selection | approved (CK-002 PASS) | P01 closure; M4.1 | 1, parallel-safe with 03A |
| [DAILY-M5-02-01](DAILY-M5-02-01.md) | task-list compact dates and badge spacing | approved (CK-001 PASS) | approved 02 | follow-up to batch 1 |
| [DAILY-M5-03A](DAILY-M5-03A.md) | `app`/task repository: bounded selected Delete and Done | approved (CK-001 PASS) | P01 closure; D-12/13; M4.1 | 1, parallel-safe with 02 |
| [DAILY-M5-03B](DAILY-M5-03B.md) | task routes/form/detail and one confirmation modal | approved (CK-001 PASS) | 02 card/selection seam; 02-01 presentation correction; P01 | 2 |
| [DAILY-M5-03C](DAILY-M5-03C.md) | activate selected actions and single/bulk deletion | approved (CK-001 PASS) | 02, 02-01, 03A, 03B accepted outputs | 3 |
| [DAILY-M5-04](DAILY-M5-04.md) | integrated M5 acceptance gate | approved (CK-001 PASS) | 02, 02-01, 03A, 03B, 03C | 4 |

Workflow status sync: 02 is `approved` after [CK-002 PASS](../../feedback/DAILY-M5-02-ck-002.md) at source-code commit `039e768f69185114e56058e42fcff485e3fbc91d`; this changes status metadata only, not the frozen ticket contract. 02-01 is approved after [CK-001 PASS](../../feedback/DAILY-M5-02-01-ck-001.md) at code commit `68042349ce35070aaf7944994a5cf57aed0121d8`. 03A is approved after [CK-001 PASS](../../feedback/DAILY-M5-03A-ck-001.md) at code commit `8494afc6e7d557e93fc79fab9f0f075215c04324`. 03B is approved after [CK-001 PASS](../../feedback/DAILY-M5-03B-ck-001.md) of [GO-002](../../checkpoints/DAILY-M5-03B/go-002.md) at code commit `8a3270ee55caeb5962ac3db6c0724ef2f06b26ae`; its modal handoff correction is now [D-14](../../contexts/implementation/decisions.md#d-14--m5-03b03c-confirmation-handoff-correction) for 03C consumption. 04 is `approved` after [CK-001 PASS](../../feedback/DAILY-M5-04-ck-001.md) reviewing [GO-001](../../checkpoints/DAILY-M5-04/go-001.md) at integrated code SHA `3e449d01d4c63d622acabe5e1617ec33c0473584`; this status metadata update leaves the frozen ticket contract unchanged. 03A is distinct because its authenticated SQL/API authority and two-account proof differ from UI activation; 03B is distinct because routing, editing and the modal have a separate history/focus proof; 03C consumes both to produce visible mutation; 04 owns only integration evidence, not repairs. Additional validation cost: separate 02 Chromium card/state evidence, 03A disposable MySQL/API isolation, 03B Chromium route/form history, 03C combined browser/API action checks, and 04 full current-commit regression.

## Entrypoint → endpoint → handoff and activation

| Handoff / expected use path | Producer → consumer and outcome | Activation |
| --- | --- | --- |
| H-M5-02 / UP-M5-02 | `/` shell → `task-client` account-owned list → `task-list` cards and visible-page selected IDs → 03B card navigation and 03C action toolbar. Selection is local UI state, reset on query/page/session change. | 02 card/selection active; 02-01 corrects card date and badge presentation without changing IDs or selection; card destination activated by 03B, actions by 03C. No editor-modal fallback. |
| H-M5-03A / UP-M5-03A | Authenticated `POST /delete` and selected-Done API → validated distinct ID array (1–50), account from session → repository affected/skipped counts → 03C result/error handling. | `preparation-only` as a user capability; immediate activation successor 03C. Endpoints are API reachable and tested in 03A, no UI control yet. |
| H-M5-03B / UP-M5-03B | `/new`, `/:id`, `/:id/edit` direct loads/history → shared shell, task form/detail and account-owned single-task API → stored task/detail or unavailable state; shared modal takes `{kind, count?, intent, trigger}` and returns confirmed/cancelled action without mutation itself → 03C deletion consumer. | Route/create/edit/detail status and dirty modal active in 03B; delete variant consumed in 03C. |
| H-M5-03C / UP-M5-03C | Selected IDs and account-scoped API results + confirmation result → refreshed list/count or detail-to-list navigation, visible partial/error state → user. | Active in 03C, replacing old per-row delete/complete flow. |
| H-M5-04 / UP-M5-04 | Accepted code and ticket evidence → current-commit Chromium/API/quality/source-difference ledger → CK and M7-P03. | `not-applicable`: evidence-only gate. |

No production export exists solely for tests. Each handoff preserves task ID identity and authenticated account ownership; UI IDs are untrusted, server session is authoritative. 03A does not expose per-ID foreign/missing distinctions. 03C does not retain stale selection after a changed page/filter/session. Routes never use sample preview data or browser `localStorage` as production state.

## Existing schema, ERD and confirmed query boundary

**Existing, user-confirmed D-12/D-13; proposed structural changes: none.** `accounts(id BIGINT UNSIGNED PK, email_normalized VARCHAR(320) UNIQUE, name VARCHAR(160), job_title VARCHAR(160), password_hash VARCHAR(255), theme ENUM('light','dark'), created_at/updated_at TIMESTAMP(3))`; `sessions(id BIGINT UNSIGNED PK, token_hash BINARY(32) UNIQUE, account_id BIGINT UNSIGNED FK, expires_at/created_at TIMESTAMP(3), revoked_at TIMESTAMP(3) NULL)`; `tasks(id BIGINT UNSIGNED PK, account_id/modified_by_account_id BIGINT UNSIGNED FK, title VARCHAR(255), priority ENUM('LOW','MEDIUM','HIGH'), status ENUM('TODO','DONE'), start_date/due_date DATE NULL, content JSON, created_at/updated_at TIMESTAMP(3), completed_at TIMESTAMP(3) NULL, INDEX(account_id,updated_at,id))`. Sources: `src/migrations/001_accounts.sql`–`003_account_theme.sql`.

```mermaid
erDiagram
  accounts ||--o{ sessions : has
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : modifies
```

**Confirmed queries:** 02 uses the existing account-scoped list/discovery read and already returned content/dates/updatedAt, with no projection or sort change. 03B uses existing account-scoped single-task read/create/edit/single-status operations. 03A adds bounded multi-ID Delete under `tasks.account_id = session.account.id AND id IN selected IDs`, and bounded multi-ID Done under the same ownership/ID predicate plus `status = 'TODO'`, setting `completed_at`, `modified_by_account_id`, `updated_at` at transition; distinct IDs, max 50, changed/skipped counts without foreign-task leakage. No migration, seed, enum or relationship change. A material query or schema deviation requires a revised schema/ERD display and new explicit user confirmation before ticket amendment or implementation.

## UI source → owner → acceptance → planned evidence

| Source region and intentional M5 difference | Single owner, shared contract and variation | Ticket AC → evidence |
| --- | --- | --- |
| `.task-table`, `.table-scroll`, `renderTable`, `.preview-wrap`, source completion checkbox → bounded card grid | 02 `task-list.js/.css`; consume existing `task-rich-content.js` validation and `local-calendar.js`; 03B activates card-to-detail, 03C activates actions. No inline checklist, row expansion or direct status checkbox. | 02 AC-01/02/03, 03B AC-01, 03C AC-01; 02-01 AC-01..04 for presentation → fresh 320/390/700/1280 Chromium light/dark, real API tasks, empty/filled/filtered/selected/Done/Overdue/long Delta. |
| P01 `.dates` and `.labels` → compact card header | 02-01 owns date formatting/alignment and responsive badge gaps in `task-list.js/.css`; start left, arrow centered, due right above title, full accessible dates and visible year when needed. | 02-01 AC-01..04 / RC-01..04 → [CK-001](../../feedback/DAILY-M5-02-01-ck-001.md), paired live/study Chromium captures at 320/390/700/1280 in both themes and focused regression. |
| `#stats`, `#overviewToggle`, `#activeFilters`, `.compact-tools`, `#pager` | 02 discovery owner preserves five filters, mobile toggle, search/sort/pager; adds Check/Uncheck at `#activeFilters`; 03C owns contextual count/Done/Delete below it. | 02 AC-02/04; 03C AC-01 → live toggle/filter/page/selection/focus and responsive captures. |
| Source `#modal/#form`, `.properties`, `#ribbon`, Quill and footer → `/new`, `/:id`, `/:id/edit` | 03B one shared shell/header/nav via `daily.js`, one new/edit form contract and read-only view; 03B confirmation surface varies by dirty/deletion text; 03C consumes delete variant. No modal editor, source status selector or duplicate exit. | 03B AC-01..05, 03C AC-02 → route/history/validation/401/404/modal/focus screenshots desktop/mobile in both themes. |
| Source shell, theme, drawer, header New, Settings | `daily.js/.css` existing owner; 02 adjusts New color/search fit, 03B routes New; Settings remains M4 owner. | 02 AC-04, 03B AC-01, 04 AC-01 → compare source shell and P01 list/route captures with current code. |

Common shell contract on `/`, `/new`, `/:id`, `/:id/edit`: same sidebar/mobile bar, profile/date, active task navigation, theme tokens and drawer; list alone has Task overview/quick filters/search/pager; new/edit use shared form; detail is read-only; mobile detail/edit hide header New. P01's reviewed route study governs intentional route surfaces. The source's welcome/register/login and Settings pages are preserved regression boundaries, not new M5 page owners. `#export` remains outside Project v4. Each GO ledger records source selector → owner → AC/RC → current-code evidence and the deliberate difference.

## Reuse, readiness and stops

| ID / code kind | Decision, owner, consumers, error/regression boundary |
| --- | --- |
| RD-M5-01 `ui-region` | `reuse-existing` shell/nav/theme in `daily.js/.css` across list/new/view/edit; route-specific content differs. Preserve drawer, profile, Settings and 401 reset. |
| RD-M5-02 `ui-region` | `extract-shared` new/edit form and task confirmation surface in 03B; same validated draft and focus/dirty lifecycle, distinct mode defaults; 03C consumes deletion variant. Modal returns intent outcome, never mutates data. |
| RD-M5-03 `transform` | `reuse-existing` Delta validation (`task-rich-content.js`) and local-day rule (`local-calendar.js`); 02 adds local inert excerpt/relative-time presentation, no second validator or calendar owner. Invalid timestamp yields neutral fallback. |
| RD-M5-04 `data-access` | `reuse-existing` task repository/session lookup and discovery; 03A extends only selected mutations. SQL ownership and error semantics remain server-owned; UI never sends owner ID. |
| RD-M5-05 `state-workflow` | `keep-local` visible-page selection in 02 versus persisted task status in repository/03A: different lifecycle and trust boundary. 03C is the named bridge. |
| RD-M5-06 `style-role` | `reuse-existing` `daily.css` theme/action/danger roles for list, routes and modal; six priority fills follow D-11; no parallel theme store. |

Bounded candidate discovery inspected `task-list`, `task-client`, `task-editor`, `task-discovery-ui`, `daily`, `task-rich-content`, `local-calendar`, `json-transport`, `app`, `task-repository`, migrations and source DOM/CSS/JS; P01 closure and component boundary record variants. Existing SQL/session authority, Quill validation, discovery calendar, shared shell and quality commands are reused. Security readiness IDs: SR-M5-01 `implement-now` session-owned multi-ID mutations (03A/03C); SR-M5-02 `implement-now` safe inert Delta excerpt/full read-only content (02/03B); SR-M5-03 `preserve-seam` 401/session reset and no production browser storage (02/03B/03C); SR-M5-04 `preserve-seam` existing same-origin/cookie boundary and M7 TLS decision (03A/03B); SR-M5-05 `implement-now` confirmation before deletion and failure without false success (03B/03C). Scoped lens: OWASP ASVS 5.0.0 authorization/input/output and browser topics, OWASP Top 10 2025 access/injection, NIST CSF 2.0 Protect and SP 800-53 AC/SC/SI. D-04 TLS/LAN is deferred to M7, not a blocker for M5 localhost routes.

Methods probe: 02 UI state is ephemeral and reset with discovery/session; 03A server ownership and changed/skipped responses address stale mixed selections; 03B history and dirty draft are one route transition owner; 03C confirms before mutation and refreshes after success; 04 validates the composed path. No new provider, event bus, generic state store, seed migration or speculative fallback. Hard stop if a ticket requires changed query projection, task schema, session authority, or route semantics beyond D-11/12/13. M7 consumes the reviewed M5 gate; M6 remains undefined.

## Date presentation follow-up

User-requested follow-up after CK-002. The parent remains approved with its original frozen contract. The follow-up owns the date presentation repair, badge spacing and live visual proof. Its accepted output at `68042349ce35070aaf7944994a5cf57aed0121d8` is the presentation baseline for 03B/03C and the integrated 04 gate. Downstream consumers retain their existing ID, selection and action contracts. No schema, query, API projection or route change is authorized by 02-01.
