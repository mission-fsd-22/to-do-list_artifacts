# DAILY-TS-M2-1 — sentralisasi terarah M2.1

- Status: closed; M2.1 achieved; revision v1; milestone DAILY-IC-M2.1. Closeout: [DAILY-M2-1 close-001](../../checkpoints/DAILY-M2-1/close-001.md). Integrated code reviewed at `7e511fc6b3c062bcab434b1cd126508446bb634d`.
- Authority: [Project v4](../../contexts/project/project-v4.md), [Stack v4](../../contexts/stack/stack-v4.md), [Implementation Context](../../contexts/implementation/index.md), [M2.1](../../contexts/implementation/milestones/M2.1-code-centralization.md), [M2 closeout](../../checkpoints/DAILY-M2/close-001.md), [decisions D-01/02/06/09/10](../../contexts/implementation/decisions.md), [audit C-01–07](../../evidence/DAILY-M2-1-audit/audit-report.md), and code-repository AGENTS.md. Parent M2 is achieved. No M3/M4 capability, new provider, schema migration or LAN opening is authorized.
- Database gate: the user explicitly approved the existing schema/ERD and C-03 query design in this conversation before ticket finalization. The approval covers internal deduplication of the two status-update expressions, with no structural or semantic change. A material redesign requires renewed approval.
- Quality authority: D-10, existing npm run lint, npm run format:check, npm test (Chromium), npm run test:db. No new formatter/linter setup or exception. Prototype and Atlas artifacts remain outside application formatting/linting.

## Registry and order

| Ticket | Owner outcome | State | Direct dependency | Batch |
| --- | --- | --- | --- | --- |
| [DAILY-M2-1-01](DAILY-M2-1-01.md) | Shared same-origin JSON transport | approved · [CK PASS](../../feedback/DAILY-M2-1-01-ck-001.md) | M2 closeout | 1 |
| [DAILY-M2-1-02](DAILY-M2-1-02.md) | Shared browser task-rich-content owner | approved · [CK PASS](../../feedback/DAILY-M2-1-02-ck-001.md) | M2 closeout | 2 |
| [DAILY-M2-1-03](DAILY-M2-1-03.md) | Single repository completed-at transition expression | approved · [CK PASS](../../feedback/DAILY-M2-1-03-ck-001.md) | M2 closeout; database gate approved | 3 |
| [DAILY-M2-1-04](DAILY-M2-1-04.md) | Shared scrim style token | approved · [CK PASS](../../feedback/DAILY-M2-1-04-ck-002.md) | M2 closeout | 4 |
| [DAILY-M2-1-05](DAILY-M2-1-05.md) | Current-commit integration and audit gate | approved · [CK PASS](../../feedback/DAILY-M2-1-05-ck-001.md) | 01–04 accepted outputs | 5 |

P01–P04 had no semantic dependency on each other and were executed sequentially to reduce shared test/asset conflicts. P05 was a separate aggregate decision, not a repair ticket; its fresh audit and lint/format/Chromium/DB/visual evidence were reviewed at the combined commit. All owner and aggregate reviews passed; see the closeout above. Any later work consuming these seams belongs to its own downstream ticket and gate.

## Data contract approved for C-03

Existing: accounts has id BIGINT UNSIGNED PK; sessions has id BIGINT UNSIGNED PK and account_id BIGINT UNSIGNED FK to accounts; tasks has id BIGINT UNSIGNED PK, account_id and modified_by_account_id BIGINT UNSIGNED FKs to accounts, status ENUM(TODO,DONE), completed_at TIMESTAMP(3) NULL, updated_at TIMESTAMP(3), and owner/update/id index. One account owns zero to many sessions and tasks and may be the last modifier of zero to many tasks. The current source schema is code-repository src/migrations/001_accounts.sql and 002_tasks.sql. Proposed schema delta: none. PUT and PATCH retain UPDATE tasks WHERE id = ? AND account_id = ?, transaction, session-derived modifier, and read-after-write. Only their identical completed_at CASE expression is given one internal owner. TODO becomes NULL, first DONE gets server timestamp, DONE to DONE retains it. Empty owner result is null/404; failed write rolls back. No new query, index, migration, production seed or filter.

| Existing table | Columns and types relevant to this set | Keys |
| --- | --- | --- |
| accounts | id BIGINT UNSIGNED; email_normalized VARCHAR(320); name VARCHAR(160); job_title VARCHAR(160); password_hash VARCHAR(255); created_at, updated_at TIMESTAMP(3) | id PK; email_normalized UNIQUE |
| sessions | id BIGINT UNSIGNED; token_hash BINARY(32); account_id BIGINT UNSIGNED; expires_at, revoked_at, created_at TIMESTAMP(3) | id PK; token_hash UNIQUE; account_id FK → accounts.id (cascade delete) |
| tasks | id, account_id, modified_by_account_id BIGINT UNSIGNED; title VARCHAR(255); priority ENUM(LOW,MEDIUM,HIGH); status ENUM(TODO,DONE); start_date, due_date DATE; content JSON; created_at, updated_at, completed_at TIMESTAMP(3) | id PK; account_id and modified_by_account_id FK → accounts.id; index(account_id,updated_at,id) |

```mermaid
erDiagram
  accounts ||--o{ sessions : owns
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : last_modified_by
```

## Reuse and use-path registry

| ID / kind | Decision, owner, consumers, boundary |
| --- | --- |
| RD-01 integration-adapter | extract-shared C-01: new browser JSON transport owner, consumed by account-client and task-client. Same-origin credentials, conditional JSON header, 204 and invalid-body result are common; per-client 401, messages, generation guard and busy state remain local. |
| RD-02 integration-adapter + identifier-schema | extract-shared C-02: browser rich-content owner, consumed by task-editor and task-list. Loader, Divider, formats and browser content guard share lifecycle; editor toolbar/save and list preview/checklist fallback remain local. Server task-contract remains authoritative. |
| RD-03 state-workflow + data-access | extract-shared within task-repository C-03: one completed-at transition expression used by updateTask and setTaskStatus. Transactions and owner predicates stay with each query. |
| RD-04 style-role | extract-shared C-04: daily.css owns one scrim value consumed by mobile drawer, editor dialog and delete dialog. Priority colors remain local. |
| RD-05 data-access | keep-local C-05: account and task repositories have different connection, UTC and ownership lifecycle. No global DB wrapper. |
| RD-06 predicate-validator | keep-local C-06: browser guard serves UX/read-only rendering; server validation is a separate trust boundary. |
| RD-07 ui-region | reuse-existing C-07: daily.js/daily.css retain shell, navigation, header and profile ownership; no page-local shell. |

UP-01/H-01: account-client and task-client → shared JSON transport → existing API response/error → each client UI. UP-02/H-02: My Tasks editor/list → shared browser rich-content owner → Delta editor or safe preview/checklist → task-client and user. UP-03/H-03: Express PUT/PATCH → task-repository updateTask/setTaskStatus → shared internal transition expression → owner-scoped MySQL task state and existing JSON response. UP-04/H-04: daily.css token → drawer/editor/delete backdrop rules → rendered scrim. UP-05: audit/test operator → selected repeatable commands and comparison → gate report for M2.1 closure. All production changes activate in their owner ticket. P05 has no runtime activation. None introduces a compatibility path or a test-only production helper.

## Source UI bindings and visual contract

Baseline code-repository requirements/UI/daily-workspace-quill-v12.html, SHA-256 FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4. Its standalone CSS/JS is reference only. M1 shell in daily.js/daily.css, M2 editor in task-editor.js/css, and M2 list/delete in task-list.js/css are the current owners. The common contract is existing light-theme surface, typography, responsive shell and overlay scrim; My Tasks alone has New task and task editor/delete states. Source theme-dark and Settings belong to M4, and source filters/pager to M3. Do not add them here.

| Binding | Source region/state → owner → criterion → fresh evidence |
| --- | --- |
| UI-01 | HTML mobile aside/drawer backdrop and responsive CSS at 700px → daily.js/daily.css, P04 AC-01/02 → Chromium mobile drawer open/closed, computed color and source/current capture. |
| UI-02 | HTML dialog::backdrop, #modal/#form/#editor, Quill handlers → task-editor, P02 AC-01/02/03 and P04 AC-01/02 → desktop/mobile create/edit, validation, asset failure, backdrop capture. |
| UI-03 | HTML #tasks/detail/checklist and delete confirmation → task-list/task-client, P02 AC-02/03 and P04 AC-01/02 → empty/filled, preview/checklist, delete open/cancel, desktop/mobile capture. |

All captures compare source and application with equivalent data/viewport and document intentional existing differences: MySQL instead of localStorage/demo, local Quill instead of CDN, absent M3/M4 controls. A stable committed source baseline may be cited by artifact commit/path/blob; screenshots and functional runs of changed implementation must be new at the ticket code revision. No screenshot is required for out-of-scope sections.

## Readiness and exit

Security-readiness IDs SR-01 transport/session/error boundary, SR-02 Delta/browser/server authority, SR-03 owner-scoped persistence and rollback, SR-04 scrim-only style boundary are mapped in owner tickets. M2.1 keeps D-04 LAN policy deferred and D-09 Quill advisory path unchanged. Audit discovery covered 20 baseline production units and direct consumers; P05 reran the documented method on the integrated commit and verified C-01–04 owners, C-05/06 local, and C-07 reused. All five tickets and the current-code gate have CK `PASS`; M2.1 closeout is recorded at [DAILY-M2-1 close-001](../../checkpoints/DAILY-M2-1/close-001.md).
