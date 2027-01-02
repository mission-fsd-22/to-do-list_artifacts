# DAILY-M1-05 scoped UI comparison

- Current code: `3808dcbed881e5029e764fca60479b4723c9b9dd`; source HTML SHA-256: `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4` (unchanged).
- Fresh `npm test` on that code revision: Playwright 1.66.1, Chromium 161.0.8219.4, Windows, 1280×800 desktop, 390×844 mobile, plus 701×800 and 700×800 breakpoint. Browser-local date in captures: Tuesday, December 29, 2026. The source and live workspaces use Aditya / Personal workspace and zero tasks. Live data came from registration/login against disposable MySQL; source used its built-in demo profile for visual comparison only.
- Current `live-*` and `current-*` screenshots in this directory were captured at the reviewed code revision. The same run recaptured all 11 source states in isolated `test-results/daily-m1-05/`; their SHA-256 values matched the immutable prior captures, so the source files are cited below rather than copied. The source snapshots were originally captured for code `9d0f0481ef729a787264a20d3cc5867b5fc4b04a`; the source HTML, viewport, Chromium/Windows environment, and visual fixture remain applicable. These are comparison baselines, not proof of current app behavior.

| State | Source → current owner → acceptance → observed difference |
| --- | --- |
| Desktop/mobile welcome | `#welcome`, `.auth-card` → `src/ui/daily.js`, `daily.css` → RC-03; `source/live-{desktop,mobile}-welcome.png`: same card hierarchy, text, colors and width. Demo footer omitted, making current card shorter. |
| Desktop/mobile login | `#loginForm` → `daily.js`, `account-client.js` → RC-01/03; `source/live-{desktop,mobile}-login.png`: same email/password layout and return links; demo footer omitted. |
| Desktop/mobile register | `#registerForm` → same owners → RC-01/03; `source/live-{desktop,mobile}-register.png`: same field order and styling; app uses backend-approved 12-character minimum rather than demo's 8-character minimum. |
| Desktop/mobile confirmation error | `#authError` → same owners → RC-01/03; `source/live-{desktop,mobile}-error.png`: same visible error and filled fields, rendered as text; live error comes from controller validation. |
| Desktop/mobile empty workspace | `aside`, `.mobile-bar`, `#workspace/#tasks/#heading` → `daily.js`, `daily.css`, `account-client.js` → RC-02/03; `source/live-{desktop,mobile}-workspace.png`: sidebar/header/date/profile and empty text align. Overview, search/filter, pager, New task and Settings are outside M1, so empty text is higher. Session profile replaces demo profile. |
| Mobile drawer | `#sidebar`, drawer JS/CSS → same owners → RC-03; `source/live-mobile-drawer.png`: 290px drawer, brand, My Tasks and profile align. Settings omitted; Keluar added to shell for scoped sign-out. Close button has a focus outline in current capture because keyboard focus is verified there. |

`current-*` screenshots capture the isolated shared UI contract and 700/701 breakpoint; `live-*` captures prove the rendered app after real HTTP/MySQL interaction. `tests/ui.spec.js` verifies drawer focus cycle, Escape, backdrop, reduced motion and breakpoint; `tests/ui-live.spec.js` verifies signed-in drawer focus and account state. The prototype's `localStorage` demo account is not used by production UI. Task list, editor, Settings and theme were not evaluated for this M1 ticket.

## Immutable source capture locators

All entries are at artifact commit `ec92907d0c09e923a9aa56bd441285e40c33284b`, prefix `evidence/DAILY-M1-04-go-001/`, captured in Chromium/Windows at the viewports above. Git tree blob SHA values:

| Path suffix | Blob SHA |
| --- | --- |
| `source-desktop-welcome.png` | `00e5249886eefefbd510b3b3e33512240281477c` |
| `source-desktop-login.png` | `c79e4f82b2cc5b0819f55e8a912f3c159fcb1b44` |
| `source-desktop-register.png` | `5062e591e70a4ef41b87fa88848d0a3e9e355027` |
| `source-desktop-error.png` | `acf09101a38f2084953a1f84d5e5b38ea36dfe6c` |
| `source-desktop-workspace.png` | `8f530bf9168e2bd67ae082cc0da89eed0027debd` |
| `source-mobile-welcome.png` | `31b966c4b248989344183cb7edaa0b47abe199e3` |
| `source-mobile-login.png` | `4621abfd0cfe21f0cb1f6fcd31e07b8f14c1506c` |
| `source-mobile-register.png` | `10e313c40c2efbd6a508fb88eadde2a727d2e778` |
| `source-mobile-error.png` | `23657afaba04f4aca7b109e9cd6422a09b5ef8c5` |
| `source-mobile-workspace.png` | `f6d15b314b6bde8c2cd82682b9e7b74066128e3f` |
| `source-mobile-drawer.png` | `b7bc5e77c1fda3613d9e296185f241851f167809` |
