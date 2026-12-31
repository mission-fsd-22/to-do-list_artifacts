# DAILY-M6-05 — HTTP and data owner relocation without query change

- State: approved; CK-001 [PASS](../../feedback/DAILY-M6-05-ck-001.md); GO-001 [handoff](../../checkpoints/DAILY-M6-05/go-001.md) on code commit `ce03a0dc454992ea12ebf026f128d0c98e224408`; batch 3; M6-P05. Source: set [index](README.md), audit A-00/02, M6 D-15 (previously confirmed schema/ERD/query invariant), M5 D-12/13, D-10. Dependencies: approved 01 and 03; D-15 within exact scope. Successor: 06 via H-M6-05. Activation: `active-in-this-ticket`. Reuse: R-M6-03 `reuse-existing`, R-M6-05 `keep-local`. SQL classification: no SQL change (`not-applicable` to migrations/production data); ephemeral tests consume 03.

## Outcome and exact scope

Recompose `src/app.js` into one Express app owner with account/task routes and focused origin/session middleware; relocate account/task repository, contract, discovery and platform config/DB files to named owners. Keep `server.js`, `migrate.js`, migrations and UI static root as entrypoints. Update imports, package/test direct paths and relative static/vendor paths. Preserve route order, cookie/origin/session checks, status/error JSON, direct task routes, `/delete`, all repository SQL and transaction semantics exactly. No new endpoint, schema, query, fixture SQL, fallback router or HTTP compatibility alias.

## Entrypoint, endpoint and handoff

Caller: `server.js` `createApp` composition and `migrate.js`; HTTP request path/body/cookie/origin are untrusted, valid server session yields account ID. Endpoint: same HTTP status/headers/body and account-scoped stored result for existing account/task operations, or same rejection/no side effect. H-M6-05 sends 06 composed route/static map, unchanged SQL inventory and API/DB proof. UP-M6-05: server→app/middleware→domain route→existing validator/repository→MySQL→HTTP response→04 browser. A relocated repository must be reached by production routes, not tests alone. Old monolithic route path is retired; no duplicate registration.

## Existing data, empty state and security

The set index displays the **existing, previously confirmed** accounts/sessions/tasks/schema_migrations columns, keys, ERD/cardinality and affected queries; **proposed structure/query change: none**. New database applies existing migrations only; new account has no tasks, valid profile and empty discovery result; missing ID and foreign ID keep same non-disclosing outcome. First task create is account-owned. SR-M6-01 `implement-now`: origin/session/ownership checks still cover every mutation and read; SR-M6-03 `preserve-seam`: HTTP composition remains sole CSP header owner for 02/06. Account/task transaction lifecycle remains separate. Source SQL/migrations must remain unchanged; old and new repository SQL expressions and parameters are compared, not merely tested for a few outputs.

## Acceptance criteria and Review Contract

| AC / row | PASS iff harness, observation and locator | Forbidden substitute / regression |
| --- | --- | --- |
| AC-01 / RC-01 (A-02, M5) | Route/middleware order map and live API probes show same account/task endpoints, `/delete`, direct routes, 200/404 static/vendor paths, cookie/origin/401/error semantics. | Unit-only router test or dormant old app. |
| AC-02 / RC-02 (D-15) | Diff inventory shows unchanged migration files, SQL text/parameter binding, transaction, filters, sort, paging, owner/status/delete semantics after relocation; test fixture SQL unchanged. | “No schema migration” alone, or SQL rewrite claimed equivalent. |
| AC-03 / RC-03 (D-12/13, SR-M6-01) | `npm run test:db` on disposable DB proves first-use empty account, two-account read/write/delete isolation, selected Done/Delete and failure/no-side-effect cases through real server/repository. | Mock DB or client-supplied account ID. |
| AC-04 / RC-04 (D-10) | `npm run lint` and `npm run format:check` pass separately; focused HTTP/DB command results and SHA recorded. | Full Chromium gallery as substitute for API/DB proof. |

## Validation, evidence and hard stop

Record a compact route/status table, SQL diff/inventory, changed-file map, focused test exits and SHA. 06 owns broad browser integration. If an SQL, fixture SQL, transaction, projection or query semantic change is needed, do not proceed under this ticket: present revised schema/ERD/query and obtain fresh explicit user confirmation, then refresh planning.

