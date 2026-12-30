# DAILY-M5-03A — authenticated selected-task mutations

- State: `approved` ([CK-001 PASS](../../feedback/DAILY-M5-03A-ck-001.md); [GO-001](../../checkpoints/DAILY-M5-03A/go-001.md) at code commit `8494afc6e7d557e93fc79fab9f0f075215c04324`); batch 1; M5-P03A; code repository `https://github.com/mission-fsd-22/to-do-list`, baseline `703343e3e552ed944153b86adeb163430e388c3b`.
- Authority: [set and confirmed schema/ERD](README.md#existing-schema-erd-and-confirmed-query-boundary), [D-12/13](../../contexts/implementation/decisions.md), M5, Project v4, Stack v4, AGENTS.md. Dependencies: M4.1/P01; parallel-safe with 02. Successor: 03C only activation consumer; 04 gate.
- Activation: `preparation-only` as user capability; API itself reachable now and immediately consumed by 03C. RD-M5-04/05. Legacy: `forbidden`. SQL: selected runtime statements under confirmed query scope, no intended migration or production data seed. Empty: ES-M5-03A.

## Outcome and exact scope

Extend `src/app.js` and `src/task-repository.js` with `POST /delete` receiving an array of selected task IDs after the UI confirmation and a bounded selected-Done API operation under D-13. The exact Done endpoint path may follow existing `/api/tasks` convention; record it in GO and the 03C handoff. Both require authenticated session, same-origin mutation guard, distinct valid IDs (1–50), and account ownership from server session. Delete selected TODO or DONE rows; Done changes only owned TODO, setting status/completion/modifier/updated timestamp together. Return total changed/skipped counts without revealing foreign/missing identity. Invalid, unauthenticated and storage-error results do not claim success. No UI, single-task route, schema, migration, discovery SQL or client-owned account ID.

## Entrypoint, endpoint, handoff and use path

Entrypoint: Express same-origin JSON mutation route, `request.body.ids` untrusted array of task IDs, session cookie verified by existing account owner. Invalid type/duplicates/zero/over-50 rejects without mutation; 401/403 follow existing response behavior. Endpoint: JSON `{changedCount:number, skippedCount:number}` after account-scoped operation, or existing error envelope; no per-ID existence disclosure. `H-M5-03A`: endpoint/result/error contract to 03C `task-client` selected action; `ids` are correlation set for the request, authenticated account ID is never accepted from browser. Repeated Done on already-Done IDs skips; stale/missing/foreign IDs skip. For Delete, repeat after success skips absent IDs; partial selection is visible by counts. `UP-M5-03A`: Express registered route → session guard → bounded validator → task repository SQL with account predicate → MySQL → JSON; 03C later exposes this to user. API integration evidence proves this preparatory path; do not claim visible user capability.

True path: one server-validated selected operation per action; no client loop over single-task endpoints and no unscoped `IN` query. `ES-M5-03A`: valid bounded list with no matching owned rows returns changed 0/skipped length, no initialization; empty array is invalid. First owned TODO Done or owned Delete produces counts and persisted change. Disposable two-account MySQL fixture, cleanup with isolated database/transaction; no test-only migration or durable seed. GO inventories migration graph 001–003 unchanged.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, evidence, forbidden substitute and regression |
| --- | --- | --- |
| AC-01 / RC-01 | D-12: selected Delete accepts only distinct bounded IDs with session account, removes only owned matches and reports changed/skipped without per-ID foreign disclosure | `npm run test:db` disposable MySQL/API: two accounts, TODO/DONE, foreign/missing/stale, 1/50/51, duplicate/invalid IDs, 401/403 and DB fault; inspect rows and response. Mock-only or client delete forbidden. Single/Delete All regression. |
| AC-02 / RC-02 | D-13: selected Done updates only owned TODO and all four transition fields, skips DONE/missing/foreign without leakage, repeated request has no further change | Disposable MySQL/API mixed status, 50 bound, stale/foreign, repeat, fault and two accounts; compare persisted timestamps/modifier/status and counts. UI-only status change forbidden. |
| AC-03 / RC-03 | D-01/12/13: same-origin/session guard, no browser account ID, invalid input yields no write and errors never indicate mutation success | Adversarial API requests with mismatched origin/content type/owner and invalid cookie; inspect affected rows and error envelope. Existing auth/discovery regressions. |
| AC-04 / RC-04 | D-10/SQL hygiene: no migration/seed added; affected lint/format and API/DB checks pass; handoff endpoint and actual path recorded | Migration inventory, `npm run lint`, `npm run format:check`, `npm run test:db`, code SHA/logs and API contract for 03C. Unit-only/seed migration forbidden. |

## Security readiness and hard stop

SR-M5-01 (`implement-now`, RC-01..03): session-derived ownership, bounded IDs and non-leaking outcomes at DB boundary. SR-M5-04 (`preserve-seam`, RC-03): reuse same-origin/cookie path, leave M7 D-04 TLS/LAN policy alone. Methods: server-side predicate and transaction/error semantics stay in repository, not browser state. Stop if query requires extra columns/projection, changed limit/ownership semantics or a new persistence structure; re-display schema/ERD and obtain explicit approval first.
