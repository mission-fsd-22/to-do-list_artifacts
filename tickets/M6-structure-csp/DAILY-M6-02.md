# DAILY-M6-02 — remove inline styles and run CSP Report-Only

- State: approved; CK-001 [PASS](../../feedback/DAILY-M6-02-ck-001.md); batch 2; M6-P02. Source: set [index](README.md), M6 CSP-01–04, D-16, source UI auth/shell, M5 closeout. Dependency: approved 01 map. Successor: 06 via H-M6-02; 04 consumes CSS path if touched. Activation: `active-in-this-ticket` for Report-Only only. Reuse: R-M6-02/03. SQL: not applicable. Empty state: signed-out welcome and signed-in empty task list must render unchanged.

## Outcome and exact scope

Replace only `daily.js`'s three production inline styles (welcome margins and shell nav display) with owner CSS classes. Put a candidate CSP **Report-Only** header at the HTTP document response boundary, not each template. Probe real auth, shell, Settings, list, editor and dialog paths with local Quill assets. Preserve existing CSS tokens, markup/copy/focus and source/M5 accepted route differences. No enforced policy, unsafe source, Trusted Types, new asset origin, or unrelated visual redesign.

## Entrypoint, endpoint and handoff

Production caller: Express document request (path/headers untrusted, server route owns response); CSS classes rendered by auth/shell view. Endpoint: HTML response with one `Content-Security-Policy-Report-Only` header and browser computed styles matching prior roles. Violation ledger records directive, URL/route, mode and disposition. H-M6-02 gives 06 the tested policy string, zero/remaining violation list and style comparison; 04 consumes the CSS class/URL ownership. UP-M6-02: `server.js`→Express static/direct route→Report-Only header→Chromium violation events; `ui/index.html`→auth/shell→CSS class→visible page. Invalid/unknown route remains existing 404 behavior. Old inline attributes are removed; no parallel style fallback.

## Required invariants, security and UI

SR-M6-03 `implement-now`: measure before enforcement and forbid `unsafe-inline`/`unsafe-eval`; SR-M6-02 `preserve-seam`: user data never enters a constructed HTML string. Shell shared across My Tasks/Settings; list-only New/active nav remain M5 variants. Source welcome/register/login empty/input/error at 390 and 1440, shell/drawer around 700/701 and both themes are comparison regions, using existing M5 captures where unchanged. No DB dependency; test account and task records are ephemeral when flows need them.

## Acceptance criteria and Review Contract

| AC / row | PASS iff harness, observation and locator | Forbidden substitute / regression |
| --- | --- | --- |
| AC-01 / RC-01 (CSP-01, AGENTS) | Static scan finds zero production `style=` in scoped auth/shell and Chromium computed `margin-top`/nav display plus focused paired auth/shell captures match committed source/M5 baseline at representative 390/1440 and 700/701; note intentional M5 variants. | Screenshot alone without computed values; unchanged baseline recapture. |
| AC-02 / RC-02 (CSP-02/04, D-16) | Live document/direct route responses carry Report-Only header; Chromium records violation events for auth, Settings, list, new/edit/detail, dirty/Delete dialogs and Quill format/checklist/divider/read-only/asset-error paths, with per-directive disposition. | Standalone Quill probe or header unit test alone. |
| AC-03 / RC-03 (CSP-03, D-16) | Scoped sink review shows API/user values still use text/validated Delta, and no user value is concatenated into `innerHTML`; applicable scenario produces no unsafe content. | “CSP passed” as proof of safe sink. |
| AC-04 / RC-04 (D-10) | Existing `npm run lint` and `npm run format:check` pass on the committed changed scope under repository configs; focused Chromium spec passes. Record commands, SHA and exits separately. | Full visual matrix or generic build result. |

## Validation, evidence and hard stop

One current capture per changed auth/shell representative state/theme plus breakpoint pair; link stable baseline by artifact commit/path/blob, with its original code SHA. Save concise violation JSON/text and response-header observation. Full suite is owned by 03/06. If Quill or a real flow has relevant violation, leave policy in report mode and hand exact failure to 06; do not loosen directives merely to claim clean. New CSP architecture/asset origin requires planning refresh.
