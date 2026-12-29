# DAILY-M1-03 — real account, session and profile backend

- State: `approved`; batch 2; trace: M1-P03, REQ-06/12, SC-05/09.
- Code repository/commit used for planning: `https://github.com/mission-fsd-22/to-do-list` at `e768fb8a670628b377555edbdf3bf6f739e4fa03`.
- Authority: [M1 P03](../../contexts/implementation/milestones/M1-account-workspace.md), [D-01/D-04](../../contexts/implementation/decisions.md), [Project account workflow](../../contexts/project/project-v4.md), [Stack v3](../../contexts/stack/stack-v3.md).
- Dependency: 01 accepted `H-01` schema/runtime and `H-02` quality commands, plus available disposable MySQL. Successor: 04 consumes `H-04`; later task milestone consumes session-derived owner ID after its own planning. Activation: `active-in-this-ticket`. Legacy: `forbidden`. SQL: no new migration unless required by the accepted H-01 schema; ephemeral test setup only.

## Outcome and exact scope

Implement backend registration, login, session lookup, sign-out and authenticated profile read using Express/mysql2/MySQL. Registration accepts name, email, jobTitle, password and confirmation; email must be unique, password hash computed server-side, registration does not silently act as login. Login returns a server-issued session cookie; protected read uses session identity, not an account ID supplied by browser. Define documented HTTP request/response/error semantics for 04. Credential/session details are decided under P01's researched contract before implementation and evidenced here: hash method/work factor, opaque token handling, cookie flags/expiry, invalidation, request protection and bounded login attempts. Do not expose hash/token in profile response or logs. No task API, profile editing, Settings, browser storage account authority, or data-demo migration.

## Entrypoint, endpoint, handoff and use path

- `UP-03`: HTTP request from browser/test client → Express validation/auth/session middleware → account/session repository on `H-01` → status/JSON and cookie. Inputs are untrusted form fields or cookie; server validates and derives identity. Invalid data, duplicate email, wrong credentials, missing/expired/revoked session and DB errors return distinct safe failure outcomes without partial success.
- Endpoints: registration persists one account and returns nonsecret account confirmation; login persists/identifies one session and issues a protected cookie; current-profile returns `{id, email, name, jobTitle}` for the session account; sign-out revokes that session and clears cookie. Exact route names/status codes are fixed in 03's published API contract, not guessed by 04.
- `H-04`: account API/cookie contract → 04 UI entrypoint. Required fields above, stable error categories for duplicate/validation/credential/session/DB failure, server-derived owner identity, cookie lifecycle and no raw secret data. HTTP transport on localhost; future task handlers must derive owner from the same session middleware. Retry of failed login creates no session; repeated sign-out remains unauthorized afterward. 04 proves the browser calls this path.

## Initial state, true path, methods and readiness

`ES-03`: new DB has no account: current-profile is unauthorized, login fails, first valid registration creates exactly one account, subsequent login returns the same stored profile; duplicate registration cannot overwrite it. Failed DB write cannot be reported successful. Two accounts stay isolated under concurrent reads/updates within M1's available operations. The only operational path is HTTP → server session/owner → MySQL; browser-provided user ID, localStorage credential/session and demo account paths are absent. The database's uniqueness constraint plus server error mapping must agree; do not rely on client validation. Session invalidation is persistent enough for a later request to fail after sign-out.

Security readiness: `SR-02A` (`implement-now`, D-01/Project/Stack; ASVS authentication, OWASP auth failures, NIST IA): server hash, safe credential responses and login attempt control. `SR-02B` (`implement-now`, D-01; ASVS session/authorization, NIST AC/SC): opaque expiring/revocable session, protected cookie and per-request owner derivation, including forged identity rejection. `SR-02C` (`implement-now`, D-01; ASVS input/data protection, NIST SI): server-side validation, parameterized DB operations, no secret leakage. `SR-04` (`preserve-seam`): secure cookie/HTTPS configuration is explicit; no LAN claim before D-04. Detailed policy selected in 01 handoff must be recorded, not silently invented in 03.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, observations, evidence and forbidden substitute |
| --- | --- | --- |
| AC-01 / RC-01 | Project/M1: valid registration creates one durable account; duplicate email and invalid fields do not create/overwrite an account. | HTTP plus disposable MySQL rows before/after, retry/duplicate/malformed cases; verify hash is not plaintext. A mocked repository is insufficient. |
| AC-02 / RC-02 | D-01: correct login establishes a session, wrong credentials and bounded attempts fail safely, sign-out/expiry prevent reuse. | HTTP cookie jar tests against live Express/MySQL, stale/forged/expired cookie and post-logout requests; inspect cookie attributes. A client-only redirect fails. |
| AC-03 / RC-03 | D-01: protected profile is exactly the session account and rejects no-session, forged account ID and other-account attempts. | Two-account HTTP tests, profile/DB observations, concurrent account operations; no response leaks hash/token. DOM filtering is not proof. |
| AC-04 / RC-04 | M1/Stack: stored profile returns after new session; DB outage/failed write never reports success and leaves no partial account/session. | Restart/new-cookie-jar and induced DB failure test, inspect rows and safe errors. A passing unit test without DB is insufficient. |
| AC-05 / RC-05 | H-04/D-03: documented request/response/error/cookie contract is callable by 04; changed JS passes lint/format and relevant tests. | Invoke each live HTTP route, record contract and commands/results. An unused handler/export fails. |

GO records actual endpoints, schema fields, policy settings, test fixture cleanup, package versions and evidence paths; CK checks the committed use path and direct regression of 01 schema/server. A policy conflict or new external auth provider requires planning refresh.
