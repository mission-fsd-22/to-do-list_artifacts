# DAILY-M6-03 scenario inventory

Code repository: https://github.com/mission-fsd-22/to-do-list; code commit: `2b14d74c25abf98dfa6ebb9539f554e55a9f0eeb`.

Old live spec: 26 declarations; new flow specs: 26 declarations. Names and skip declarations preserved; five full-suite skips remain. `playwright.config.js` sets one worker for serial disposable DB execution.

| Old source | Scenario | New owner |
| --- | --- | --- |
| `tests/ui-live.spec.js:156` | M5-03C selected actions and detail deletion use one confirmed account-scoped request | `tests/ui-live-task-routes.spec.js:17` |
| `tests/ui-live.spec.js:306` | M5-03C fifty visible IDs and session loss keep server authority | `tests/ui-live-task-routes.spec.js:167` |
| `tests/ui-live.spec.js:390` | M5-03B live routes create edit detail and dirty history | `tests/ui-live-task-routes.spec.js:238` |
| `tests/ui-live.spec.js:502` | M5-03B live validation failure isolation and safe detail | `tests/ui-live-task-routes.spec.js:349` |
| `tests/ui-live.spec.js:653` | M5-03B live route visuals and modal at responsive widths | `tests/ui-live-task-routes.spec.js:500` |
| `tests/ui-live.spec.js:839` | M5-03B live Quill failure blocks route save and session expiry clears draft | `tests/ui-live-task-routes.spec.js:686` |
| `tests/ui-live.spec.js:864` | M5-03B live list context returns after detail | `tests/ui-live-task-routes.spec.js:711` |
| `tests/ui-live.spec.js:935` | M5-03B live long title and Delta fit detail and edit | `tests/ui-live-task-routes.spec.js:782` |
| `tests/ui-live.spec.js:994` | M5-03B live dirty Forward preserves and follows original destination | `tests/ui-live-task-routes.spec.js:841` |
| `tests/ui-live.spec.js:1040` | M5-03B live dirty reload requests native warning | `tests/ui-live-task-routes.spec.js:887` |
| `tests/ui-live.spec.js:1068` | Settings profile, theme, source comparison and delete all ${viewport.name} | `tests/ui-live-auth-settings.spec.js:23` |
| `tests/ui-live.spec.js:1211` | Settings result kinds preserve UI policy when success copy changes | `tests/ui-live-auth-settings.spec.js:166` |
| `tests/ui-live.spec.js:1251` | Settings distinguishes server validation and a failed list refresh after Delete All | `tests/ui-live-auth-settings.spec.js:206` |
| `tests/ui-live.spec.js:1309` | Settings cancel, database failures, account isolation and logout use live sessions | `tests/ui-live-auth-settings.spec.js:264` |
| `tests/ui-live.spec.js:1429` | discovery cards, criteria, paging and account reset use the live API | `tests/ui-live-discovery-list.spec.js:17` |
| `tests/ui-live.spec.js:1709` | discovery rejects failed and stale responses without replacing current results | `tests/ui-live-discovery-list.spec.js:297` |
| `tests/ui-live.spec.js:1777` | registration, login, reload, two accounts and sign-out use MySQL | `tests/ui-live-auth-settings.spec.js:382` |
| `tests/ui-live.spec.js:1838` | ${viewport.name} live auth and empty shell | `tests/ui-live-auth-settings.spec.js:442` |
| `tests/ui-live.spec.js:1899` | shared transport keeps account and task failure policy in Chromium | `tests/ui-live-auth-settings.spec.js:503` |
| `tests/ui-live.spec.js:1975` | task list, editor, persistence and account isolation in Chromium | `tests/ui-live-discovery-list.spec.js:366` |
| `tests/ui-live.spec.js:2130` | task failures preserve draft and server-backed detail | `tests/ui-live-task-routes.spec.js:910` |
| `tests/ui-live.spec.js:2182` | hostile task text remains text and session expiry hides task data | `tests/ui-live-task-routes.spec.js:961` |
| `tests/ui-live.spec.js:2230` | duplicate, invalid and expired sessions, and database outage stay signed out | `tests/ui-live-auth-settings.spec.js:577` |
| `tests/ui-live.spec.js:2319` | M5-02 live cards, visible selection and responsive source regions | `tests/ui-live-discovery-list.spec.js:521` |
| `tests/ui-live.spec.js:2644` | M5-02-01 live compact dates match the card study | `tests/ui-live-discovery-list.spec.js:846` |
| `tests/ui-live.spec.js:2839` | M6-02 Report-Only CSP and auth shell styles on live routes | `tests/ui-live-visual.spec.js:17` |

Capture selection: `DAILY_UI_CAPTURE_MODE=current` writes only current names when `DAILY_UI_EVIDENCE_DIR` is set; `all` retains legacy source/current mode. Focused desktop Settings probe wrote ten current captures and zero source/study captures to temporary `test-results`; it was removed after inspection. No screenshot was added to this checkpoint.
