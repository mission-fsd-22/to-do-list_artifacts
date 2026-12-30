# DAILY-M4-03 integrated visual review

- Code repository: `https://github.com/mission-fsd-22/to-do-list`; reviewed commit `411fa099eef129d9b40b977c81850f062d8c60cb` (clean worktree). Source HTML SHA-256: `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.
- `npm test` on this commit used Playwright 1.66.1 Chromium, system font, desktop 1440×900 and mobile 390×844 on December 30 2026. It passed 36/36. `DAILY_UI_EVIDENCE_DIR` captured new images in an isolated temporary directory; the current Settings images and two drawer/scrim images were promoted here. The harness also generated source captures; unchanged source comparison baselines are referenced below instead of copying them.
- The source baseline images are from artifact commit `3268748e2f847fc073e2568862ab8fa922ec903f`, originally observed against code `411fa099eef129d9b40b977c81850f062d8c60cb` at the same viewports and Chromium environment. Source HTML and capture procedure are unchanged; their blobs were verified at that artifact commit. The current commit is the same code commit. The current app captures and test run above are new observations.

| Source baseline | Git blob SHA |
| --- | --- |
| `evidence/DAILY-M4-02-go-001/settings-source-desktop-light.png` | `fea33967be71bfa944dfab94f3b79877dbcc5ac6` |
| `evidence/DAILY-M4-02-go-001/settings-source-desktop-dark.png` | `bc838c092548c1dee80578177d852e73c5808fc0` |
| `evidence/DAILY-M4-02-go-001/settings-source-mobile-light.png` | `53e69c60901e78525ee11a6c64704987d606bc0a` |
| `evidence/DAILY-M4-02-go-001/settings-source-mobile-dark.png` | `5f5d521e82feb8b6532246c88fb183341e586d29` |

| Source HTML / state | Current owner | AC/RC | New current-code evidence and observation |
| --- | --- | --- | --- |
| `#nav/#heading/#new`, desktop sidebar, 700px drawer, My Tasks ↔ Settings | `src/ui/daily.js`, `daily.css` | AC/RC-03,04 | `settings-{desktop,mobile}-{light,dark}.png`, `current-700-drawer.png`, `scrim-current-mobile-drawer.png`; Settings active, New task hidden, mobile drawer/close focus in Chromium log. |
| `#settings/#username/#job/#accountEmail/#saveProfile`, Profile → Account → Appearance → Data; empty/valid/invalid/error | `daily.js`, `account-client.js` | AC/RC-02,03 | Settings pairs above; live Playwright checks verified profile, empty validation, failed DB write, reload, sidebar, MySQL row and email. |
| `#theme`, `body.dark`, role tokens, list/filter/editor/dialog and scrim | `daily.css`, `task-list.css`, `task-discovery-ui.css`, `task-editor.css` | AC/RC-03,04 | `settings-{desktop,mobile}-{light,dark}-{editor,filled-list,dialog}.png`, `settings-{desktop,mobile}-light-empty-list.png`, `settings-{desktop,mobile}-dark-one-task-list.png`; shared accent/surface/line/text and dimming visually coherent. Filter toolbar visible; full suite exercises discovery filter popup and task UI. |
| `#clear/#tasks/#logout`; cancel/confirm, empty/filled, two accounts, 401/503 | `daily.js`, `account-client.js`, `task-client.js` | AC/RC-02,03,04 | Light empty/list captures; native confirm text, cancellation without request, owner-scoped deletion, failure and logout/401 reset asserted in Chromium and DB logs. |

Visual comparison at both viewports: shell width and spacing, heading, Settings panel border/background, section order, input dimensions, typography and mobile drawer align with source. Settings screenshots differ in account name/job and live server email. Current app adds status/error text when needed and keeps the shared sidebar logout. `#export` is absent by Project v4/M4 scope. The dark primary text uses the approved contrast role rather than source white. Source `localStorage` demo is replaced by authenticated MySQL API. Delete All keeps the native confirmation; the task-specific delete dialog and editor use the shared scrim. The dark one-task capture was named `dark-empty-list` by the existing harness, but is accurately named here; it contains the first task before a second task is added. Empty task state is directly captured in light and asserted after dark-theme Delete All in Playwright.
