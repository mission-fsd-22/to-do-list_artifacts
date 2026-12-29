# DAILY-M2-04 — daftar tugas dan alur terintegrasi

- State: `approved` (CK PASS; see [CK-001](../../feedback/DAILY-M2-04-ck-001.md)); batch 3; trace M2-P04, OUT-01/02/03/04, SC-01/03/04/05/10. Code baseline `56685ccb3a8edf79301b512fa762eb1aac24d1db` at `https://github.com/mission-fsd-22/to-do-list`.
- Authority: [M2](../../contexts/implementation/milestones/M2-task-lifecycle.md), [D-01/02/06/09/10](../../contexts/implementation/decisions.md), [set](README.md), source HTML lines 8, 15, 36, 40–44. Dependencies: 02 H-02 and 03 H-03; M1 shell. Successor: 05 H-04 and M3 base list.
- Activation: `active-in-this-ticket`. Legacy: `forbidden`. SQL: no new migration/query structure; consumes 02 query. Tests use ephemeral fixtures only.

## Outcome and exact scope

Replace M1 empty My Tasks placeholder with a real basic list and wire 03 editor to 02 API. Show empty/filled/Done rows, priority/date columns, detail preview/full, checklist state/progress, checkbox status, Edit and one-task Delete confirmation. Keep all DONE rows visible in the basic list; Completed filter belongs M3. No stats/search/filter/sort popup/pager, Settings, dark theme, Delete All, demo data or browser-authoritative storage.

## Entrypoint, endpoint, handoff and expected use-path

- `UP-04`: M1 signed-in account client after `/api/profile` → task client `GET /api/tasks` → `#tasks` table or empty state; New/Edit → 03 draft → 02 POST/PUT; checkbox/preview checklist → 02 status/update; confirmed Delete → 02 DELETE; successful response → reload/render canonical task state. Input task IDs/content come from server response; UI never chooses owner. Missing session returns auth flow; DB failure shows error without removing/marking task optimistically.
- H-04: 04 → M3 list extension and M4 delete-all consumer: task JSON/H-02, one owner-scoped list state, row rendering and task mutation refresh contract. M3 may add discovery controls/query under its approved decision; M4 adds Settings Delete All under its own approval. 05 consumes current live browser/backend evidence.
- Endpoint: signed-in My Tasks reflects persisted account-owned rows after action, reload and new login. One network/API source of truth. Remove M1 placeholder-only rendering from active workspace and remove test fixture/editor state from production path; M1 empty message remains when actual API list is empty.

## Initial state, reuse, UI and security

`ES-04`: a new account sees the source empty message, can create first task, then sees a row; unknown/deleted task gives clear unavailable/not-found state without a stale editable row. Failure to save preserves editor draft and prior list. RD-01 reuse M1 shell; RD-04 reuse 03 editor; RD-05 client controls delegate authoritative status to 02. No duplicate editor, CSS token system or client validator presented as backend enforcement.

`UI-03`: source `#tasks`, `.task-table/.table-scroll/.detail/.preview-wrap`, JS `renderTable` → 04 → AC-01/02/03/04 → screenshots and interactions desktop/mobile. `UI-02`: source preview/checkProgress and `.ql-*` → 04 consuming 03 Delta contract → AC-03. `UI-04`: M1 shell/header/nav/drawer → 04 → AC-05. Source mobile table scrolls horizontally at min width, header remains usable; no M3 fixed pager yet. Dialog Delete uses source confirmation semantics, focus remains usable. Light visual tokens only; dark M4. New task appears only signed in. Preview uses read-only Quill Delta or safe text fallback and cannot execute malicious content; checklist toggles persist through API.

SR-01 `implement-now` (D-01/SC-05, ASVS authorization): UI handles account switch/session loss but backend 02 remains authority; test two accounts. SR-02 `implement-now` (D-09, ASVS output/OWASP injection): no untrusted HTML export and no script execution in preview. SR-03 `implement-now` (Project/M2): save/delete/status failure never signals success. SR-04 `preserve-seam`: no LAN/cookie change.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, evidence and forbidden substitute |
| --- | --- | --- |
| AC-01 / RC-01 | M2/D-02: empty and filled list, columns/tags, title/checkbox, horizontal mobile table and responsive shell match source sections in scope. | Fresh Chromium desktop/mobile screenshots with comparable data and documented differences; isolated DOM fixture fails. |
| AC-02 / RC-02 | M2/Project: create→reload/login→edit→Done→reopen→confirm single Delete reflects DB; cancel leaves row; two accounts stay separated. | Real browser/API/MySQL Playwright journey, DB/API inspection; frontend mock fails. |
| AC-03 / RC-03 | D-06/D-09: Delta formatting, checklist progress/toggle, preview/full detail survive reload; hostile content does not execute. | Browser screenshots/actions and DB Delta comparison; generated HTML string snapshot fails. |
| AC-04 / RC-04 | M2/Project: invalid form, failed save/status/delete, empty/not-found and session expiry show accurate state; no false success. | Playwright error and fault cases, before/after DB or API state, draft retention. Alert alone without state proof fails. |
| AC-05 / RC-05 | D-02/M1: signed-in header/nav/drawer and sign-out remain functional; source-to-owner differences recorded. | Chromium desktop/mobile account regression and screenshots; one viewport fails. |
| AC-06 / RC-06 | D-10: changed JS/CSS/HTML lint/format and relevant DB/Chromium tests pass. | Separate `npm run lint`, `npm run format:check`, `npm run test:db`, `npm test` logs with changed scope. Suite pass does not replace static rows. |

Direct regression: 01 contract, 02 owner/query API, 03 editor, M1 auth and shell. Evidence `evidence/DAILY-M2-04-<checkpoint>/`; source stable baseline may be cited, implementation screenshots fresh. Hard stop: missing H-02/H-03 or failed D-09 activation, any schema change, or request to implement M3/M4 controls.
