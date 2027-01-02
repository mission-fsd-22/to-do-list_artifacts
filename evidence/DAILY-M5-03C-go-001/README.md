# DAILY-M5-03C implementation evidence

- Code repository: `https://github.com/mission-fsd-22/to-do-list`.
- Exact code commit: `3e449d01d4c63d622acabe5e1617ec33c0473584`.
- State: implementation evidence only. This is not a GO checkpoint or CK decision.
- User direction: `yasudah perbaiki` authorized correcting the 03B modal handoff and continuing the requested 03C activation. Historical 03B CK PASS is not relabeled here.
- Structure/query: no production SQL, migration, schema, or API endpoint change. D-12/D-13 already confirmed the existing `accounts` (one-to-many `sessions` and `tasks`), `sessions`, and `tasks` schema and account-scoped selected mutations consumed by this UI. Disposable test data is removed after the browser scenarios.

## Source → owner → acceptance → proof

| Source and approved M5 variation | Code owner | Ticket rows | Current-commit proof |
| --- | --- | --- | --- |
| `#activeFilters`, source list controls → selected card toolbar below filters | `src/ui/task-discovery-ui.js`, `task-list.js/.css`, `task-client.js` | 03C AC-01/RC-01, AC-03/RC-03 | `chromium-focused.txt`, `chromium-full.txt`, `m5-03c-selected-{320,390,520,902,1280,1920}-{light,dark}.png`; live API/DB mixed TODO/DONE, 1 and 50 IDs, stale/foreign, 401. |
| Source `#modal` and task Delete confirmation → route/list shared confirmation | `src/ui/task-confirmation.js`, `task-client.js`, detail action in `task-editor.js` | 03C AC-02/RC-02, AC-03/RC-03 | `chromium-focused.txt`, `chromium-full.txt`, `m5-03c-{list,detail}-delete-{320,390,520,902,1280,1920}-{light,dark}.png`; Escape, backdrop, Cancel, pending, 503/retry, one request per confirmation, URL replacement and focus. |
| Source task dialog footer → approved full-width detail route action row | `src/ui/task-editor.js/.css`, shared shell `daily.js` | 03C AC-02/RC-02 consumer regression | Responsive Chromium test checks list-only header New, route width/height, mobile metadata, bottom footer and no overflow at all six widths in both themes. 03B remains the presentation owner. |
| Approved 03A endpoint handoff and current quality policy | `task-client.js`, existing `app.js` and repository untouched | 03C AC-04/RC-04 | `db.txt`, `lint.txt`, `format.txt`, `chromium-full.txt`. The DB test's unknown-route probe now requests `/api/missing` because `/missing` is a valid 03B page route. |

The standalone source HTML remains unchanged. M5's approved card and open route UI, rather than the source table and editor dialog, are the deliberate presentation differences. The modal now returns only `confirmed|cancelled`; 03C retains distinct IDs and sends `/delete` after confirmation. Selection, discovery and task state refresh from the server. Settings Delete All retains its separate existing flow.

## Formal handoff boundary

The artifact worktree contained pre-existing, uncommitted edits to `tickets/M5-task-cards-routes/DAILY-M5-03C.md` and its `README.md` before this work. They were preserved and are not staged by this evidence operation. The accepted 03B implementation also required a modal contract correction; its historical CK PASS remains unchanged. A formal GO/CK handoff needs a durable planning/ticket record that reconciles those sources and assigns review of the 03B correction. This evidence record does not declare `READY_FOR_CK` or update the ticket locator.
