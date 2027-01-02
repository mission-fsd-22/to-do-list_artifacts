# DAILY-M6-04 browser and UI inspection

- Code repository: `https://github.com/mission-fsd-22/to-do-list`; observed commit `7b7bdd6272e54f3c73ce2f27e40fd7fc480d4170`.
- The immutable source is `requirements/UI/daily-workspace-quill-v12.html`: CSS and breakpoints at lines 1–34, auth/shell DOM at line 36, and demo interactions at lines 37–60. It was not edited. The approved M5 difference ledger is `checkpoints/DAILY-M5-04/go-001.md` in this artifact repository.
- `chromium.log` records `npx playwright test tests/ui-live-auth-settings.spec.js tests/ui-live-discovery-list.spec.js tests/ui-live-task-routes.spec.js tests/ui-live-visual.spec.js tests/ui.spec.js tests/task-confirmation.spec.js --project=chromium`, exit 0: 35 passed, 5 existing skips. The disposable MySQL/browser flows were serial. `DAILY_UI_CAPTURE_MODE=current` yielded 170 implementation captures and zero source/study captures in a temporary directory; only the eleven listed below were promoted. No baseline image was regenerated into this artifact.
- `m6-04-url-status.json` is the live URL table from the focused Chromium probe: four document routes, 26 owned assets and two Quill assets return 200; sixteen retired URLs return 404. The document loaded one `/main.js` script, and all 26 owned assets loaded with 200. The two Quill assets were requested directly at 200 and exercised by editor flows. Direct-route and browser history assertions are in `chromium.log`.

## Source → owner → acceptance → current capture

| Source region and required state | Owner after split | Ticket row and current observation | Approved M5 difference |
| --- | --- | --- | --- |
| `#welcome`, login/register forms and `#authError`; empty, validation, error at desktop/mobile | `src/ui/auth/{view,client,styles}`; `main.js` session coordinator | AC-02/03; `live-desktop-welcome.png`, `live-mobile-welcome.png`; live auth, validation, error and reload assertions in `chromium.log` | Server accounts/sessions replace the prototype demo store; production password rule and error copy follow M5. |
| Sidebar/header/nav/profile/drawer/theme; Settings and task route variants; 700/701 | `src/ui/shell/{view,styles}`, `styles/tokens.css`, `main.js` | AC-02/03; `live-mobile-workspace.png`, `live-mobile-drawer.png`, `current-700-workspace.png`, `current-701-workspace.png`; focus/inert and route nav assertions in `chromium.log` | M5 list-only New and route hierarchy remain. |
| Settings profile/theme/Delete All; light/dark and validation | `src/ui/settings/{view,client,styles,result}` with shared shell/transport | AC-02/03; `settings-desktop-light.png`, `settings-mobile-dark.png`; real account/DB/result flows in `chromium.log` | Prototype Export JSON has no approved owner. |
| `#stats`, filter/search/popups, `#tasks`, pager; empty/filled/selected/invalid | `src/ui/tasks/workspace.js`, `list/view.js`, `discovery/view.js`, `actions/api.js` | AC-02/03; `m5-02-filled-390-light.png`, `m5-02-selected-390-dark.png`; invalid range, paging, stale result and selection tests in `chromium.log` | Approved M5 compact cards and selected actions replace source table presentation. |
| Source task modal/ribbon/dialog; M5 `/new`, `/:id`, `/:id/edit`, dirty/Delete/404/Quill failure | `src/ui/tasks/{routing,actions/client,editor/view,confirmation/view}.js` with shared content | AC-02/03; `m5-03b-edit-390-dark.png`; direct route, dirty Back/Forward/cancel, status, Delete, Delta, missing task and asset failure in `chromium.log` | M5 dedicated route editor/detail and shared confirmation replace source modal/browser `confirm`. |

## Immutable comparison objects and visual result

All baseline objects below are retrievable at artifact commit `b9f467ab1524ade66309f69d738b5175465dab13`, path `evidence/DAILY-M5-04-go-001/screenshots/<name>.png`, with the listed Git blob. They observed code commit `3e449d01d4c63d622acabe5e1617ec33c0473584` on the same source UI, M5 variants, viewport and theme. The prototype and approved M5 presentation were unchanged by M6-04, so these objects are stable comparison references; they do not assert the new commit's behavior. Fresh current images in this directory and the live flow command above establish that behavior. Pillow RGB pixel comparison used matching viewport/scenario filenames; `equal` means no differing pixel. The edit capture's sole differing rectangle contains the runtime modified timestamp.

| Baseline name (`.png`) | Blob SHA | Context and current result |
| --- | --- | --- |
| `source-mobile-welcome` | `31b966c4b248989344183cb7edaa0b47abe199e3` | Source HTML, 390 light; source reference for auth. |
| `source-desktop-workspace` | `eb2772cfaea4c729970645345e13fecb76c8a8d8` | Source HTML, desktop light; source reference for shell/list. |
| `live-desktop-welcome` | `ee495ce0d73b56597ae78ea17e1d7943534f249c` | 1280 light; current equal. |
| `live-mobile-welcome` | `9062038503246005b9bc5cb4a21f8a29df9e6b5d` | 390 light; current equal. |
| `live-mobile-drawer` | `bd96c2fdc5b5c68803fda9934e9b3cf6ff0897df` | 390 light; current equal. |
| `live-mobile-workspace` | `c524fa1260e8990b9c3d057d3024887ef36d8c66` | 390 empty light; current equal. |
| `settings-desktop-light` | `1a6e03c3fc7a9197f7ed5065d1b18cf637e4638f` | 1440 light; current equal. |
| `settings-mobile-dark` | `7af8673115110a07153d2806c435771b4a55870f` | 390 dark; current equal. |
| `m5-02-filled-390-light` | `5c60e4f22cbf44301b929029ff4418ed4b6db1e2` | 390 filled light; current equal. |
| `m5-02-selected-390-dark` | `ef5050857321271017171ffc3bd64171cf1ace42` | 390 selected dark; current equal. |
| `m5-03b-edit-390-dark` | `173367602c91de9c732f244f75c44ff837925fee` | 390 edit dark; current differs only at `(101,770)–(322,780)`, the modified timestamp. |
| `current-700-workspace` | `7ab1867bbdc5948c6c7022d6b8a8847f32842451` | 700 mobile boundary; current equal. |
| `current-701-workspace` | `bbd14668ce6581ebe129693163f26a940d8d6a0d` | 701 desktop boundary; current equal. |

## Browser HTML sink and authority inventory

| Owner | HTML string sink | Data path |
| --- | --- | --- |
| `shell/view.js` | `root.innerHTML = authMarkup() + shellMarkup()` | Both templates are fixed markup/icons; Settings markup is fixed. Profile, email, date, error and result messages use text properties. |
| `tasks/confirmation/view.js` | `dialog.innerHTML` | Fixed dialog structure; task action text and counts use text properties. Dialog returns only confirmed/cancelled intent. |
| `tasks/workspace.js` | `routeHost.innerHTML` | Fixed unavailable view; route IDs are syntactically validated and never inserted into HTML. |
| `tasks/discovery/view.js` | Region, card shell and pager `innerHTML` | Fixed templates; API values, counts, labels and filter state use text properties. |
| `tasks/editor/view.js` | Form/detail shell `innerHTML` | Fixed templates; task/profile values use text/input properties and `tasks/shared/rich-content.js` validates Delta before Quill rendering. |

`rg -n 'innerHTML|insertAdjacentHTML|outerHTML|eval\(' src/ui` found the fixed sinks above and no `insertAdjacentHTML`, `outerHTML` or `eval`. `rg -n 'account_id|localStorage' src/ui` found no production browser owner or demo store. The real server hostile title/content tests and profile text test in `chromium.log` confirm adversarial values remain literal, with no injected image execution. 401, stale response and session-loss tests confirm cleared profile, selection and draft do not reappear.
