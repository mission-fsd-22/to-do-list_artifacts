# CK-001 — DAILY-M1-03

- Result: `PASS` (first consolidated review).
- Ticket/batch: `DAILY-M1-03`, batch 2; [effective ticket](../tickets/M1-account-workspace/DAILY-M1-03.md); [GO checkpoint](../checkpoints/DAILY-M1-03/go-001.md).
- Code repository: `https://github.com/mission-fsd-22/to-do-list`; reviewed commit: `67ae449c5f32512e9a1af8643a18fc806f39cf5e` (`feature1`).
- Review target: GO checkpoint `awaiting_review` at the same commit; code worktree was clean before review and `HEAD` matched. Artifact repository was clean before this review.

## Review Contract and evidence

| Row | Ticket authority | Independent review and validation | Status |
| --- | --- | --- | --- |
| RC-01 | AC-01 / UP-03 / ES-03: valid registration durably creates one account; invalid and duplicate input do not create or overwrite; stored password is hashed. | Inspected `src/app.js`, `src/auth.js`, `src/account-repository.js`, `src/migrations/001_accounts.sql`, and `tests/db-integration.js`. Ran `npm run test:db` against disposable MySQL: exit 0. Observed zero initial accounts/sessions, rejected invalid confirmation, first registration without a cookie, normalized duplicate rejection with unchanged data, a non-plaintext password hash, and an induced account INSERT failure returning 503 without an extra row. | PROVEN |
| RC-02 | AC-02 / SR-02A-B: correct login establishes a revocable/expiring protected session; wrong credentials, bounded attempts, forged/expired/revoked cookies fail safely. | The same live HTTP/MySQL integration run exited 0. Inspected cookie creation and clearing in `src/auth.js` and session routes in `src/app.js`. Assertions cover cookie attributes, wrong/unknown credentials, the sixth failed attempt returning 429, forged and SQL-expired tokens, logout revocation and cookie expiry, replay and repeated logout, plus an induced session INSERT failure with no cookie or new row. | PROVEN |
| RC-03 | AC-03 / UP-03: profile identity is derived only from the session and returns `{id,email,name,jobTitle}`; no-session and forged identity are rejected; accounts remain isolated. | The live integration run created two accounts and HTTP sessions, fetched each profile, supplied Bob's account ID on Alice's request and still received Alice's profile, and checked concurrent reads remain distinct. It asserted exact profile keys and absence of hash/token, and checked no-session, forged token, and cross-origin mutation outcomes. Reviewed `src/app.js` and parameterized session/profile queries in `src/account-repository.js`. | PROVEN |
| RC-04 | AC-04 / ES-03: profile persists across a new server/session; database outage or failed write never reports success or leaves partial account/session state. | The live integration run restarted the server and retrieved the stored profile using a new cookie jar. Triggered account/session write failures returned safe 503 responses with unchanged row counts; after MySQL shutdown registration, login, profile, and health returned safe unavailable responses. Fresh empty state and first registration/login behavior were observed. | PROVEN |
| RC-05 | AC-05 / H-04 / D-03: callable HTTP route contract is documented; lint, format and relevant tests pass on the reviewed code commit. | Inspected `docs/account-api.md` and traced `src/server.js` → `src/app.js` → `src/auth.js`/`src/account-repository.js` → MySQL for all four endpoints. Re-ran `npm run lint` (exit 0), `npm run format:check` (exit 0), `npm run test:db` (exit 0), and `npm test` (exit 0, 7 Chromium tests passed). Each command covers the frozen scope; no mocked DB substitute was used for the integration rows. | PROVEN |

## Frozen Finding Closure Matrix

No findings or closure clauses. All applicable ticket rows are proven; no ticket-bound correction is pending.

## Decision

`PASS` for the committed DAILY-M1-03 checkpoint. The H-04 account API and session contract is available to approved successor DAILY-M1-04. Localhost HTTP is the proven boundary; this review makes no LAN or second-device claim, consistent with D-04. The process-local login attempt limit and its restart behavior are documented in the API contract and checkpoint.
