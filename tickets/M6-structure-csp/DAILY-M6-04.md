# DAILY-M6-04 — browser ownership and route continuity

- State: approved; GO-001 [handoff](../../checkpoints/DAILY-M6-04/go-001.md), CFC-001 [correction](../../checkpoints/DAILY-M6-04/cfc-001.md), CK-002 [PASS](../../feedback/DAILY-M6-04-ck-002.md); batch 3; M6-P04. Source: set [index](README.md), audit A-00/01/03–05, M5 D-11/14, source UI, D-10. Dependencies: approved 01 and 03; consume 02 CSS handoff before shared CSS edits. Successor: 06 via H-M6-04. Activation: `active-in-this-ticket`. SQL: not applicable; browser does not query DB. Reuse: R-M6-02/03 `reuse-existing`, R-M6-04 `keep-local`.

## Outcome and exact scope

Make `ui/index.html` load one browser coordinator; assign auth/session, shell/drawer, Settings and task workspace modules clear owners. Split `task-client.js` route/history/dirty guard from action/request and workspace coordination; move list/discovery/editor/confirmation pairs and existing shared modules to owner paths only with updated imports/asset URLs. Preserve card and route design, session generation, 401 clearing, stale response protection, Delta and confirmation. Split read-only detail or account/Settings client only where required by this boundary and backed by an actual consumer. No new page, generic state store, duplicate bootstrap or compatibility URL alias.

## Entrypoint, endpoint and handoff

Production caller: `/`, `/new`, `/:id`, `/:id/edit` document and user events (URL, form/IDs untrusted); `ui/index.html` module entry invokes browser coordinator with server-verified profile, task API responses and session-loss callback. Endpoint: corresponding rendered route, persisted API-confirmed task result or visible error/no mutation; dirty departure returns confirmed/cancelled before navigation, delete confirmation returns only intent outcome. H-M6-04 gives 06 the single bootstrap/import graph, current browser path and scoped visual/flow evidence. UP-M6-04: document→one bootstrap→shared shell→task/Settings owner→existing JSON transport→account-scoped HTTP response→UI. Superseded old monolithic entry and URLs become unreachable and return 404 where retired. Browser never supplies authoritative `account_id`.

## Empty/initial state, security and UI

New account yields empty list and valid `/new`; absent task yields existing unavailable/404 view without fabricated record. First save refreshes list from server. Session loss clears profile, selection and drafts; stale responses cannot restore them. SR-M6-01/02 `implement-now`: preserve session authority and safe text/Delta sinks. Shared shell contract: nav/header/profile/drawer/theme across My Tasks/list/new/view/edit/Settings; list alone shows New, active nav varies, drawer focus/inert and 700/701 transformation stay. Source and approved M5 variants are the visual authority.

## Acceptance criteria and Review Contract

| AC / row | PASS iff harness, observation and locator | Forbidden substitute / regression |
| --- | --- | --- |
| AC-01 / RC-01 (A-00/01/03–05) | Import/URL map shows one loaded bootstrap and all moved module/CSS/Quill paths 200, retired URLs 404, no duplicate route/action handler; direct route and browser history work in live Chromium. | Static imports alone, compatibility alias or test-only caller. |
| AC-02 / RC-02 (M5, AGENTS) | Focused Chromium flows cover empty/filled/selected list, filter invalid/pager, new/edit/detail valid/invalid, dirty Back/Forward/cancel, Delete confirm/cancel, Quill failure, 401/404 and fresh server result. | Unit-only route tests or account demo data. |
| AC-03 / RC-03 (M5 UI, A-03) | Current-revision paired captures of touched auth/shell/list/editor regions at representative desktop/mobile and boundary 700/701, light/dark where styles changed, match source/M5 approved states; copy, focus, hierarchy and responsive layout preserved. Source→owner→AC→capture ledger notes intentional M5 differences. | Every route×width×theme×state screenshot grid, or source alone for approved M5 route change. |
| AC-04 / RC-04 (SR-M6-01/02) | Real 401 and delayed-response scenarios clear all task/account state; sink inventory and adversarial text confirm no untrusted HTML string construction. | CSP header as substitute for safe DOM data path. |
| AC-05 / RC-05 (D-10) | Focused Chromium suite and separately recorded `npm run lint`/`npm run format:check` pass at committed SHA. | One broad screenshot or build result. |

## Validation, evidence and hard stop

Use 03's per-flow gate and current-only capture mode; link immutable M5 comparison objects with artifact commit/path/blob and source SHA. One concise flow log, URL status table, sink inventory and representative captures suffice. 06 owns the full integrated rerun. If 04 needs new API/SQL or a different route contract, stop and refresh planning; 05 owns server changes.
