# DAILY-M2-01 — kontrak dan skema tugas

- State: `approved`; batch 1; trace M2-P01, OUT-01/04, SC-01/05/10. Code baseline `56685ccb3a8edf79301b512fa762eb1aac24d1db` at `https://github.com/mission-fsd-22/to-do-list`. GO checkpoint: [go-001](../../checkpoints/DAILY-M2-01/go-001.md); CK review: [ck-001](../../feedback/DAILY-M2-01-ck-001.md), code commit `0490b82e91193d3ca6ed9172b6b06dd66df4a3b6`.
- Authority: [M2](../../contexts/implementation/milestones/M2-task-lifecycle.md), [D-01/06/09/10](../../contexts/implementation/decisions.md), [set dan persetujuan skema](README.md). Dependency: M1 account/session/DB handoff. Successors: 02 via H-01a, 03/04 via H-01b.
- Activation: `preparation-only` for task capability, activated by 02; migration runner itself is reachable. Legacy: `forbidden`. SQL: `intended-migration` plus `ephemeral-test-setup`; no production-data seed.

## Outcome and exact scope

Define the task record and server-owned validation boundary, add one repeatable migration for the user-approved `tasks` schema, and publish a stable JSON/API field contract for 02/03. Preserve `001_accounts.sql`, account/session behavior and M1 quality commands. No HTTP task routes, UI, search/filter/pager, Delete All, or LAN changes. The approved schema/ERD is in the set index; a material deviation needs renewed user confirmation before code/query or downstream ticket amendment.

## Entrypoint, endpoint, handoffs and expected use-path

- `UP-01`: `npm run migrate` → `src/migrate.js` → next numbered migration in `src/migrations/` → `tasks` table with PK, two account FKs, indexes and migration version. Empty DB and DB with M1 accounts both work; failure is explicit. 02 is the immediate production consumer of schema and validator.
- H-01a: 01 → 02 task repository/routes. Fields: `id` serialized decimal string; `accountId` and `modifiedByAccountId` are server-only decimal IDs; `title` trimmed nonempty at most 255; `priority` LOW/MEDIUM/HIGH; `status` TODO/DONE; `startDate`/`dueDate` calendar `YYYY-MM-DD` or null; `content` JSON `{format:'quill-delta',version:1,data:{ops:[...]}}`; `createdAt`, `updatedAt`, `completedAt` ISO UTC timestamp or null; `modifiedBy` display profile from joined account. Invalid values yield validation error, not partial write.
- H-01b: 01 → 03 editor/04 list for the same field names and date/status/Delta semantics. Browser guidance can use this shape but server validation remains authoritative. 03 cannot invent a different persistence format.

## True path, SQL and initial state

`SQL-01` intended migration creates only approved task table and indexes, registered by existing runner; no test seed. `SQL-02` ephemeral isolated schema/database or fixture rows with cleanup tests migration/validation. Source demo localStorage task array is never migrated. `ES-01`: zero task rows remains a valid account state; migration inserts none. First POST in 02 is the first row handoff. Existing sessions/accounts survive repeat migration. `status=TODO` implies `completed_at=NULL`; `DONE` implies timestamp; the validator rejects due date before start date when both present. Initial create date is supplied by editor as browser-local calendar date, server validates a real date and never silently reinterprets its timezone. Timestamp persistence uses UTC and precise API serialization; M3's day/query boundary remains D-07.

The server accepts only bounded Quill Delta structure needed by source ribbon: text ops, checklist/list/header/bold/italic/underline/blockquote/code-block and `{divider:true}` embed. Reject unsupported embeds/attributes, malformed ops, scriptable data, more than 2,000 ops, more than 30,000 text code points, or serialized `content` over 64 KiB. Preserve Quill's required terminal newline and accept its blank document. Do not sanitize by converting untrusted Delta to trusted HTML. The existing `express.json({limit:'16kb'})` is an observed request cap; 02 raises the task transport limit enough for the frozen 64 KiB content ceiling while keeping a finite cap and rejecting oversize input.

## Reuse, invariants, security and exclusions

RD-02 `identifier-schema`/`predicate-validator` `extract-shared`: 01 owns task field meanings and server validator for 02; 03/04 consume JSON shape but have local UX validation. RD-03 `data-access` `keep-local`: task repository is 02, pool/runner M1 reused. SR-01 `implement-now` (D-01/D-06, ASVS authorization): account ownership fields only from server session; schema FKs maintain referential integrity. SR-02 `implement-now` (D-06/D-09, ASVS input/OWASP injection): bounded Delta/date/title/status/priority validation; unsafe structure rejected. SR-04 `preserve-seam`: no LAN/cookie change. No silent default account, demo user, fixture migration, or general-purpose repository.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, evidence and forbidden substitute |
| --- | --- | --- |
| AC-01 / RC-01 | Approved schema/ERD, M2-P01: new/repeat migration creates exactly the agreed task fields, account relations and index, preserving M1 tables. | Disposable MySQL migrate twice on empty/with-accounts; inspect `information_schema`, FK cardinality, migration ledger and existing rows. SQL text alone fails. |
| AC-02 / RC-02 | D-06, M2: server contract rejects invalid title/priority/status/date, invalid Delta/unsupported embed/oversize; valid checklist and divider round-trip. | Validator plus MySQL JSON round-trip cases; record exact ceilings and payload examples. Browser-only validation fails. |
| AC-03 / RC-03 | D-01, approved schema: owner/modified-by identities originate only from session in downstream use; TODO/DONE/completedAt invariants are documented and testable. | Static handoff inspection and adversarial validator cases; 02 must prove live session/query use. User-supplied account ID acceptance fails. |
| AC-04 / RC-04 | D-10: changed JS passes approved ESLint severity and changed app code passes Prettier check. | `npm run lint`, `npm run format:check`, exit codes and changed-file list in GO evidence. Generic tests do not substitute. |

Direct regression: M1 migration and account/session DB integration. Evidence: `evidence/DAILY-M2-01-<checkpoint>/` and GO/CK link to each RC result. Hard stop: schema change beyond approved fields/relations, unbounded Delta policy, or broken M1 migration requires planning/user schema review. P01 does not claim a running task feature.
