# DAILY-M2-02 — API dan penyimpanan satu tugas

- State: `approved`; batch 2; trace M2-P02, OUT-01/02/03/04, SC-01/03/04/05/10. CK review: [ck-001](../../feedback/DAILY-M2-02-ck-001.md). Code baseline `56685ccb3a8edf79301b512fa762eb1aac24d1db` at `https://github.com/mission-fsd-22/to-do-list`. GO checkpoint: [go-001](../../checkpoints/DAILY-M2-02/go-001.md), code commit `31976d475dcb8c9e24cf4da8db78e0efa772662a`.
- Authority: [M2](../../contexts/implementation/milestones/M2-task-lifecycle.md), [D-01/06/09/10](../../contexts/implementation/decisions.md), [set](README.md). Dependency: 01 H-01a and M1 session API. Successor: 04 H-02; M3/M4 consume task data later.
- Activation: `active-in-this-ticket`. Legacy: `forbidden`. SQL: no new intended migration; `ephemeral-test-setup` only.

## Outcome and exact scope

Expose authenticated create, list basic, get one, update fields/status, and delete one task through Express and MySQL. Status toggling and editor status use one server transition rule; every mutation sets `modified_by_account_id` from the session. No search, view filters, pagination, Delete All, Settings, browser UI, or schema extension.

## Entrypoint, endpoint, handoff and expected use-path

- `UP-02`: browser/HTTP with existing cookie → `src/app.js` task routes and M1 `profileForRequest` equivalent → P01 validator → task repository through `src/db.js` pool → MySQL `tasks` → JSON/error. Input route path `id` is untrusted decimal ID; body fields are untrusted JSON, no account owner accepted. Missing session 401; invalid body 400; absent/foreign task same non-disclosing 404; DB failure 503. M1 same-origin write protection applies.
- Routes/endpoint contract: `POST /api/tasks` 201 task; `GET /api/tasks` 200 `{tasks:[...]}` basic newest modified first; `GET /api/tasks/:id` 200 task; `PUT /api/tasks/:id` 200 task; `PATCH /api/tasks/:id/status` 200 task; `DELETE /api/tasks/:id` 204. ID and JSON shape follow H-01a. Explicit no-op or repeated status update must not silently move `completedAt` if status stays DONE. Reopen sets `completedAt` null; transition TODO→DONE sets current UTC timestamp.
- H-02: 02 API → 04 browser client: task JSON with ID, title, priority, status, start/due, content, created/updated/completed timestamps and modifiedBy display name; mutation success only after DB commit, stable error codes for session/validation/not-found/unavailable. 04 must avoid optimistic false success. Single request is retry-safe only for reads/status idempotent same-state; POST is not auto-retried.

## True path, SQL, initial state and invariants

One route→session→server validator→owner-scoped SQL→response path. Remove no M1 account route; never add localStorage fallback or a second task store. Queries: insert with `account_id` and `modified_by_account_id` from session; list `WHERE account_id=? ORDER BY updated_at DESC,id DESC`; get, update, status and delete `WHERE id=? AND account_id=?`; modified-by display join remains owner scoped. Parameterized SQL; affected-row check determines 404. One DB mutation per request, no claimed success before DB confirmation. Two accounts writing concurrently must keep their own rows. `ES-02`: new account list returns `[]`, get/update/delete unknown ID returns 404, no hidden seed. Test fixtures live in disposable DB/schema or are cleaned on teardown, outside migration graph. M3 will add query semantics under D-07; no speculative view query here.

RD-03 `keep-local`: separate task repository consumes existing DB pool but never merges with credential repository. RD-05 `keep-local`: authoritative status logic server side, browser 04 only sends intent. SR-01 `implement-now` (D-01/D-06, ASVS authorization/OWASP access control): every query and write session-owner-scoped, including foreign IDs. SR-02 `implement-now` (D-06/D-09, ASVS input): P01 Delta/date enforcement on all relevant writes. SR-03 `implement-now` (M2/Project, NIST SI): DB errors are unavailable, not success. SR-04 `preserve-seam`: no LAN/auth-cookie weakening.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, evidence and forbidden substitute |
| --- | --- | --- |
| AC-01 / RC-01 | M2-P02/D-06: create/list/get/edit/status/delete persist task fields and Delta/checklist; DONE/reopen maintain completedAt. | HTTP through live Express/MySQL, reload reads and inspect rows; unit-only mock fails. |
| AC-02 / RC-02 | D-01/SC-05: unauthenticated and foreign IDs cannot read/alter/delete; modifiedBy always equals session actor; concurrent two-account writes stay separate. | Two-account API/DB adversarial test including forged body owner and cross-ID, simultaneous writes. UI hiding fails. |
| AC-03 / RC-03 | D-06/D-09: invalid title/date/priority/status/Delta/size cannot persist, unknown ID yields 404 without leaking foreign row. | HTTP negative matrix, DB before/after, stable error codes. Validator unit pass alone fails. |
| AC-04 / RC-04 | M2/Project: DB outage cannot report write success; empty list and unknown row have defined results. | Faulted DB and new-account HTTP cases; no seed. Browser-only mock fails. |
| AC-05 / RC-05 | D-10: changed JS lint, app formatting, DB integration and relevant Chromium test entrypoints pass. | Separate `npm run lint`, `npm run format:check`, `npm run test:db`, `npm test` exit codes and scope. One command does not substitute for another. |

Direct regression: M1 sign-in/sign-out/profile and origin/JSON errors, 01 migration/validator. Evidence `evidence/DAILY-M2-02-<checkpoint>/`. Hard stop: materially different schema/query contract or unsafe Delta requires return to 01/planning and renewed schema approval where applicable.
