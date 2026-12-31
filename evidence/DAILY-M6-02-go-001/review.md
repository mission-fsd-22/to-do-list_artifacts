# DAILY-M6-02 current observations

Code repository: `https://github.com/mission-fsd-22/to-do-list`; code commit `31443c1e8e44fe9f7a2d68801fff7f7edbccd489`. Chromium 1.66.1, Node 24.19.0, local disposable MySQL. The focused Playwright command was `DAILY_UI_EVIDENCE_DIR=.../evidence/DAILY-M6-02-go-001 npx playwright test tests/ui-live.spec.js --project=chromium --grep 'M6-02 Report-Only'`: 1 passed. The test creates and removes its account/task records through the existing disposable harness.

## Source region → owner → acceptance → observation

| Prototype / accepted source | Application owner | Criterion | Fresh current observation |
| --- | --- | --- | --- |
| Welcome buttons and 24/10px margins; login/register input and error | `src/ui/daily.js` auth template and `daily.css` `.welcome-login`/`.welcome-register` | AC-01 | `m6-02-welcome-390-light.png`, `m6-02-welcome-1440-light.png`, `m6-02-register-390-light.png`, `m6-02-login-error-1440-light.png`; computed margins 24px/10px and zero `#app [style]`. The 390x844 welcome capture is pixel-identical to the committed M5-04 live baseline. The 1440 capture keeps the centered card geometry seen in M5's 1280 baseline. |
| Shared My Tasks/Settings shell, sidebar and drawer across the 700/701 breakpoint | `src/ui/daily.js` shell template and `daily.css` `.workspace-nav` | AC-01 | `m6-02-shell-1440-light.png`, `m6-02-settings-1440-dark.png`, `m6-02-shell-701-dark.png`, `m6-02-drawer-700-dark.png`; computed nav `display: contents` when signed out and signed in, zero scoped inline attributes. The 700/701 switch preserves the M5 sidebar/drawer geometry. These captures show Settings and a different theme/user from the historical M5 list baselines, so they are geometry comparisons rather than pixel equality claims. |
| Live document, Settings/list/editor/dialog/Quill routes | `src/app.js` document middleware, `src/ui` consumers | AC-02 | `m6-02-csp-observation.json`: `/`, `/new`, `/{id}`, `/{id}/edit` returned 200 with one Report-Only policy and no enforced header. Unknown `.js` path remained 404 in the spec. Empty and filled list, Settings/theme/drawer, new validation, edit dirty dialog, Delete dialog, bold/checklist/divider/read-only and failed Quill script path passed. Local Quill JS/CSS returned 200 or cache 304; the deliberately aborted script failed and showed the existing error. |
| Profile/task HTML sinks | `src/ui/daily.js`, `task-client.js`, `task-editor.js`, `task-discovery-ui.js`, `task-confirmation.js`, `task-rich-content.js` | AC-03 | Reviewed `innerHTML` uses: fixed templates/skeletons only. Profile, errors, task title/metadata, discovery values and dialog copy use `textContent` or input properties; rich task content uses validated Delta through Quill. The live hostile title `<img src=x onerror=alert(1)>` remained literal text, with no task-detail image. No relevant CSP event occurred. |

## Candidate policy disposition

`default-src 'none'; script-src 'self'; style-src-elem 'self'; style-src-attr 'none'; connect-src 'self'; img-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'`

The browser event ledger is `[]`: zero events for each candidate directive on the exercised routes. There is therefore no blocked URI or event disposition to classify. The policy remains **Report-Only** for M6-06 to evaluate under its enforced-policy contract. No `unsafe-inline`, `unsafe-eval`, external asset origin or Trusted Types directive was added.

## Immutable comparison baselines

All paths below resolve at artifact commit `d2d7613b58ec2cc667d2528ff0db8a80753dcfd8`; original observed code commit `3e449d01d4c63d622acabe5e1617ec33c0473584`. Current captures above observe `31443c1e8e44fe9f7a2d68801fff7f7edbccd489`. The prototype `requirements/UI/daily-workspace-quill-v12.html` was unchanged. M5's card, route and blue token differences remain approved variants.

| Historical path under `evidence/DAILY-M5-04-go-001/screenshots/` | Blob SHA | Use |
| --- | --- | --- |
| `current-mobile-welcome.png` | `9062038503246005b9bc5cb4a21f8a29df9e6b5d` | Exact 390x844 light welcome comparison. |
| `current-desktop-welcome.png` | `ee495ce0d73b56597ae78ea17e1d7943534f249c` | Centered desktop auth card comparison at historical 1280x800 versus current 1440x900. |
| `current-700-drawer.png` | `4825e38e38fb7570b1637b8c40fa87bb69ed5c3d` | 700px sidebar/drawer geometry; historical light/list versus current dark/Settings. |
| `current-701-workspace.png` | `bbd14668ce6581ebe129693163f26a940d8d6a0d` | 701px desktop sidebar behavior; historical light/list versus current dark/Settings. |
