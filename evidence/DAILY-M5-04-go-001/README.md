# DAILY-M5-04 integrated evidence

- Code repository: `https://github.com/mission-fsd-22/to-do-list`; exact observed code commit: `3e449d01d4c63d622acabe5e1617ec33c0473584`.
- This is fresh integrated gate evidence. `screenshots/` contains 193 Chromium PNG captures from the unchanged source HTML and the authenticated application. The application captures use disposable MySQL records and both account themes. The source HTML and code worktree were not edited.
- `lint.txt`: `npm run lint`, exit 0, ESLint 10.17.0.
- `format.txt`: `npm run format:check`, exit 0, Prettier 3.10.3.
- `db.txt`: `npm run test:db`, exit 0, disposable MySQL 8.4/API. Covers clean/upgrade migration, empty/first use, two accounts, task CRUD/status, selected Done/Delete, stale/foreign IDs, invalid inputs, origin/session guards, persistence and fault cases.
- `chromium-full.txt`: `npm test -- --workers=2`, exit 0, Playwright 1.66.1 Chromium, 34 passed and 5 skipped retired-path cases. This full run intentionally did not enable screenshot capture so the existing 30-second per-test timeout was not consumed by 72 route screenshots.
- `chromium-visual.txt`: `DAILY_UI_EVIDENCE_DIR=<this directory>/screenshots npm test -- --grep 'M5-03B live route visuals and modal at responsive widths' --workers=1 --timeout=120000`, exit 0, one passed. It completed all route and confirmation captures at 320/390/520/902/1280/1920 in light and dark themes without changing assertions.
- `chromium.txt`: diagnostic first full run with capture enabled, exit 1, 33 passed/5 skipped/one 30-second timeout in the route visual test while clicking Cancel after the control was visible and enabled. The same test passed in both the ordinary full run and the focused capture run above. Do not use this diagnostic as a passing validation result.

## Capture index

| Subject | New capture paths | Observation |
| --- | --- | --- |
| Immutable source and common shell | `screenshots/source-{desktop,mobile}-{workspace,login,register,welcome,error}.png`, `screenshots/current-{desktop,mobile}-{workspace,login,register,welcome,error}.png`, `screenshots/current-{700,701}-workspace.png`, `screenshots/current-700-drawer.png` | Empty shell, auth/error boundary, 700/701 drawer transformation; compared directly at matching empty state. |
| Source task states | `screenshots/source-task-{desktop,mobile}-{empty,filled,done,reopened}.png` | Source table, completion and editor reference only; M5's approved card/route departures are described in the checkpoint. |
| Live cards and compact dates | `screenshots/m5-02-{empty,long,selected,filtered-empty}-390-light.png`, `screenshots/m5-02-filled-{320,390,700,1280}-{light,dark}.png`, `screenshots/m5-02-01-live-{320,390,700,1280}-{light,dark}.png` | Authenticated real API/Delta fixtures; 320 single-column, 390 two-column, priority fill, badge/date fit, empty/filtered/selected states. The browser assertions measure layout and accessible dates. |
| Routes and confirmation | `screenshots/m5-03b-{new,dirty,view,edit}-{320,390,520,902,1280,1920}-{light,dark}.png`, `screenshots/m5-03c-{selected,list-delete,detail-delete}-{320,390,520,902,1280,1920}-{light,dark}.png`, `screenshots/m5-03b-long-{view,edit}-{320,390,1280}.png` | The focused successful visual run supplied complete route/modal width and theme coverage; browser assertions verify bottom actions, list-only New, metadata placement, modal copy, focus and no horizontal overflow. |

The screenshots also include earlier shared Settings/auth and transport captures. Those are regression boundaries, not new M5 page ownership. Capture names identify their route/state/viewport/theme; `chromium-full.txt` supplies current-code behavior, while `chromium-visual.txt` supplies the completed current-code visual run. The selected P01 comparison baseline remains [P01 closure](../M5-P01-preview-fit/closure.md); it was inspected, not copied or relabeled as current application proof.
