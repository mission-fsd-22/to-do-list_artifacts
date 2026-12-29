# DAILY-M2-02 GO validation cases

Code repository `https://github.com/mission-fsd-22/to-do-list` at `31976d475dcb8c9e24cf4da8db78e0efa772662a`. Node v24.19.0; npm 11.17.0; Express 5.3.0; mysql2 3.27.0; ESLint 10.17.0; Prettier 3.10.3; Playwright 1.66.1 Chromium; local disposable MySQL 8.4. No external account or provider prerequisite.

`npm run test:db` ran `tests/db-integration.js`, `tests/task-contract-db.js`, and `tests/task-api-db.js` in order. Each initializes a disposable MySQL instance and removes it in `finally`. The task API harness applies the real `src/migrate.js`, listens with real Express `createApp` and `src/db.js`, registers and signs in Alice/Bob over HTTP, then sends real requests with cookies. It inspects persisted rows with a separate root connection. No test-only SQL migration or seed was added.

| Scenario | Required observation | Assertion location |
| --- | --- | --- |
| Clean account | `GET /api/tasks` returns `{tasks:[]}`; unknown GET/PUT/PATCH/DELETE all return 404; no default row | `tests/task-api-db.js`, empty/unknown assertions |
| Create, reload reads, Delta | POST returns 201, trimmed title, Alice modifier, UTC timestamps, checklist/divider JSON; GET and list read committed row; SQL checks owner, modifier, content and null completion | create/row assertions |
| Status and editor update | PATCH TODO→DONE stamps completion; repeated DONE and PUT with unchanged DONE retain exact `completedAt`; PUT DONE→TODO clears it; invalid status rejected | `done`/`repeated`/`edited`/`reopened` assertions |
| Isolation and forgery | No cookie 401, hostile origin 403; Bob's list is empty, Bob's GET/PUT/PATCH/DELETE on Alice ID all 404; forged account/modifier IDs rejected; concurrent Alice/Bob POSTs remain separate | auth, foreign-ID, invalid matrix, concurrent assertions |
| Negative matrix | Invalid title, ordered/real dates, priority, status, unsupported Delta embed, 30,001 code points, 64 KiB Delta, malformed/oversized JSON return 400 and do not add or change a task; invalid PUT matrix leaves title unchanged | invalid/afterInvalid/PUT assertions |
| Transport ceiling | Valid 20,001-character Delta exceeds old 16 KiB HTTP cap, returns 201, reads back identically, and is deleted | `largeContent`/`large` assertions |
| Database failure | Trigger-rejected INSERT and UPDATE return 503; update failure leaves TODO unchanged; normal delete returns 204 and later GET 404, Bob row persists | fault trigger/delete assertions |
| M1 and P01 regression | M1 account/session, origin/JSON errors, migration and contract DB checks; Chromium auth, empty shell, desktop/mobile UI | `db.txt`, `chromium.txt` |

The HTTP error codes are `session_required` (401), `validation_error` (400, with field for contract errors), `not_found` (404), `service_unavailable` (503), and the existing `origin_forbidden` (403) / `invalid_json` (400) boundary. The browser task list/editor belongs to ticket 04, so this checkpoint contains API/DB evidence and direct M1 Chromium regression only.
