# DAILY-M2-1-03 — one completed-at transition expression

- State: approved; batch 3; milestone M2.1-P03/C-03. Code baseline: https://github.com/mission-fsd-22/to-do-list at 1ce6543e850039f25a804cb5d5e99bf90859b2ad.
- Authority: [M2.1](../../contexts/implementation/milestones/M2.1-code-centralization.md), [audit C-03/C-05](../../evidence/DAILY-M2-1-audit/audit-report.md), [D-01/06/10](../../contexts/implementation/decisions.md), [set](README.md), and explicit user schema/ERD/query approval in this conversation. Dependency: M2 closeout and approval. Successor: 05; H-03 to PUT/PATCH callers.
- Activation: active-in-this-ticket. Reuse: RD-03 extract-shared inside repository; RD-05 keep-local account transaction. Legacy: forbidden. SQL: ephemeral-test-setup only for disposable DB fixtures; no intended-migration or production-data. Empty state: absent task or foreign-owned task yields existing 404/null, no write.

## Outcome and exact scope

In src/task-repository.js give updateTask and setTaskStatus one internal owner of the completed_at CASE expression and its target-status parameter. Retain separate PUT and PATCH SQL updates, owner predicate, transaction, UTC connection, read-after-write, modifier from authenticated session and error semantics. Do not change schema, API payload, task filter/sort, createTask or account repository. No global SQL builder.

## Entrypoint, endpoint, handoff, expected use-path

UP-03/H-03: Express PUT /api/tasks/:id and PATCH /api/tasks/:id/status, after server validation and session resolution, call updateTask(pool,id,accountId,draft) or setTaskStatus(pool,id,accountId,status). id is route input, accountId is trusted session identity, draft/status are validated server input. Both repository functions use one private completed-at transition expression and parameter rule, then execute UPDATE tasks WHERE id = ? AND account_id = ? in a transaction. The endpoint is a persisted owner task with completed_at/status/modified_by_account_id and existing task JSON, null/404 if absent, or rollback/error on failed write. First successful handoff is the saved task response to task-client. No raw accountId from browser is accepted. Production composition is app.js route → repository → MySQL → JSON → task UI. A test-only helper is insufficient.

True path: both status-changing queries consume the internal expression; remove both repeated inline CASE copies. Preserve current query shape and parameter order aside from the extraction. No fallback SQL. Existing tables: accounts(id PK), tasks(id PK, account_id FK, modified_by_account_id FK, status ENUM TODO/DONE, completed_at TIMESTAMP(3) NULL, updated_at TIMESTAMP(3)); one account owns zero to many tasks and may modify zero to many. Proposed schema/ERD change: none. TODO→NULL; first DONE→server CURRENT_TIMESTAMP(3); DONE→DONE retains the original value. Owner predicate and UTC timestamp semantics remain. Test SQL is ephemeral setup in disposable daily_task_api schema with cleanup; no seed migration or runner conditional. GO inventories migration graph (001_accounts, 002_tasks only).

## Security readiness and invariants

SR-03 implement-now (D-01/06, OWASP ASVS authorization/business logic, NIST AC/SI): both routes remain owner-scoped and session-derived, including modified_by_account_id. SR-03b preserve-seam: task transaction and rollback remain in task repository; account repository is separate due to distinct lifecycle/timezone contract. No new identity or policy provider. Negative and write-failure behavior must remain observable.

## Acceptance criteria and Review Contract

| AC / RC | Authority; PASS iff | Harness, observations, evidence; forbidden substitute and regression |
| --- | --- | --- |
| AC-01 / RC-01 | C-03: updateTask and setTaskStatus use one private transition expression; both real PUT/PATCH paths retain owner predicate, session modifier, transaction and prior JSON/error contract. | Code/call inventory and HTTP+DB integration with two accounts. A standalone expression unit test fails. Direct regression: both routes and M2 status. |
| AC-02 / RC-02 | D-06: PUT and PATCH each prove TODO→DONE timestamp, DONE→DONE timestamp unchanged, DONE→TODO null, repeated TODO null; foreign/absent ID cannot update, and failed write rolls back without success response. | Disposable MySQL/API cases with before/after rows, precise timestamp comparison, 404/error responses and two-account isolation; no mock DB substitute. |
| AC-03 / RC-03 | AGENTS.md/approval: schema and ERD remain unchanged; migration graph has only 001/002 and test setup is ephemeral/cleaned. | Migration diff/information_schema inventory and fixture teardown log. A new seed migration fails. |
| AC-04 / RC-04 | D-10: lint, format, focused API/DB and direct browser status regression pass at ticket commit. | Separate command logs, exit codes and code revision. Prior M2 PASS alone fails. |

UI source binding is existing #tasks checkbox/Done and #modal status choice → task-list/task-editor consumers → AC-02/04 → Chromium filled/Done/reopened observation at desktop/mobile where visible. No new UI owner or visual redesign. Stop and request revised schema/ERD approval before any material query or structural change beyond the approved extraction.
