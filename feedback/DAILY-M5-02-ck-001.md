# DAILY-M5-02 CK review 001

- Batch: 1; milestone: M5-P02; ticket: [DAILY-M5-02](../tickets/M5-task-cards-routes/DAILY-M5-02.md).
- State reviewed: `awaiting_review`; GO checkpoint: [GO-001](../checkpoints/DAILY-M5-02/go-001.md).
- Code repository: `https://github.com/mission-fsd-22/to-do-list`; reviewed code commit: `13841063290291ad0b1323576e3466c6ad265d4c`.
- Submitted artifact repository commit: `d6f014d6aadbb929c7365b006e29b04b766c7028`; GO-001 blob: `d47d079083205a9f10ac3ef3041149a5a98eb328`.
- Result: `CHANGES_REQUIRED`.

## Preconditions and review method

The effective ticket and batch registry are both `awaiting_review`. The code HEAD matches GO-001's reviewed commit and the code worktree is clean. The artifact worktree was clean before this review. The artifact checkout's origin and `atlas-workflow` manifest were validated. This is the first CK review; no amendment, CFC remediation, HMN authorization, or replacement contract is present.

I traversed all four frozen Review Contract rows, inspected the current card/discovery/client paths and the live Chromium test, verified the GO checkpoint blob and referenced P01 baseline blob, and visually inspected representative empty, filled, light/dark mobile, and desktop captures. I independently ran the required D-10 commands on the reviewed code commit:

- `npm run lint` — exit 0.
- `npm run format:check` — exit 0.
- `npm test -- --grep "M5-02 live"` — exit 0, 1/1 Chromium test passed.

## Review Contract

| Row | Frozen ticket authority | Independent review and evidence | Status |
| --- | --- | --- | --- |
| RC-01 | AC-01, D-11/P01: fixed priority cards, ordered badges, dates, title/excerpt/footer, Done and Overdue rules, safe inert Delta, timestamp handling, dimensions/themes | Inspected `src/ui/task-list.js/.css` and live test `tests/ui-live.spec.js:1410`. The live test checks real authenticated API data, 255-character title, 30k Delta text, TODO/DONE, overdue/today/null dates, invalid/future timestamps, minute rollover, dimensions/overflow/contrast at 320/390/700/1280 in both themes. Current captures resolve under `evidence/DAILY-M5-02-go-001/`; the cited P01 comparison blob resolves at the stated artifact commit and SHA. Visual review confirms the card layout, badge order and theme fills. | PROVEN |
| RC-02 | AC-02, D-11/D-07: visible-page selection only; no status mutation; query/page/session reset; empty-safe behavior; exact selected IDs, counts, status and focus proof | Inspected the production selection mapping/reset path in `src/ui/task-list.js`, discovery consumer in `src/ui/task-discovery-ui.js`, and live API test. The test proves empty disabled state, select/unselect counts, individual focus, page/filter reset, unchanged DONE row count, and session expiry. It does not observe or assert the actual `visibleTaskIds` and `selectedTaskIds` values delivered through the handoff; exact IDs required by AC-02 therefore remain unproven. See frozen finding CK-001. | IMPLEMENTED_UNPROVEN |
| RC-03 | AC-03, D-11/P01: overview, five filters, search/filter/sort/pager, drawer, header and theme shell remain usable; responsive, popup, focus, and source/P01 visual comparison | Inspected discovery and shell owners and the live test. It exercises all five filters, search, priority popup Apply/Reset, sort popup, pager, overview toggle, drawer and theme switch. Captures cover current filled shell at all four required widths in both themes, plus empty/selected states. Inspected the source HTML and compared its desktop shell to the existing 1280 px source capture at artifact commit `d6f014d6aadbb929c7365b006e29b04b766c7028` (blob `c6d0f16ed87bd7c9db889f9d961f96e93b93760e`) and its 390 px empty state to the current empty capture (blob `c524fa1260e8990b9c3d057d3024887ef36d8c66`). The source mobile filled capture is also available at the same artifact commit (blob `f6d15b314b6bde8c2cd82682b9e7b74066128e3f`). The P01 visual-study blob is unchanged and verified. Intentional New-button palette and search/filter row differences match the frozen ticket. No direct regression found in this row. | PROVEN |
| RC-04 | AC-04, D-10: affected lint, format and focused Chromium checks pass; source-to-owner-to-acceptance-to-evidence ledger and deliberate differences recorded | Independently reran all three required commands at `13841063290291ad0b1323576e3466c6ad265d4c`; all passed. GO-001 records the source selector → owner → AC/RC → evidence mapping and the card/table, selection, shell and 03B/03C differences. | PROVEN |

## Actual use path and boundaries

The reviewed path is authenticated `/` → `account-client.js` profile/session → `task-client.js` existing account-scoped `GET /api/tasks` → discovery render and `task-list.js` cards → user selection. Selection is local, derives IDs from the current page, and resets when query identity, page, or session changes. No query, schema, migration, or API shape changed. The retired table, expanded Quill preview, direct completion checkbox and row Edit/Delete paths are absent from the active list path; card navigation and contextual actions remain owned by 03B and 03C.

## Frozen Finding Closure Matrix

### CK-001 — Selected-ID handoff lacks required live proof

Authority: DAILY-M5-02 AC-02 / RC-02 requires checking visible-page IDs and selected IDs/counts through the live Chromium path. The submitted GO checkpoint says selection counts were verified in the DOM. The focused test at `tests/ui-live.spec.js:1499-1517` asserts checkbox counts, focus, and reset after page/search changes, but never reads or asserts `visibleTaskIds` or `selectedTaskIds`. Production code appears to construct these arrays correctly, but that does not prove the required caller-to-consumer handoff for this checkpoint.

#### Frozen Finding Closure Matrix

| Clause | Exact ticket authority and unsatisfied evidence | Observable correction/proof | Binary closure oracle and regression boundary |
| --- | --- | --- | --- |
| CK-001.a | AC-02 / RC-02 requires the live selection handoff to contain only IDs of currently visible cards and selected IDs to match checked cards. Current live test asserts DOM checkbox counts but does not inspect the handoff arrays. | Extend the focused live Chromium evidence to observe the production selection handoff and assert exact `visibleTaskIds` and `selectedTaskIds` for individual selection, Check all, Uncheck all, page/filter reset, and empty state. Keep the real authenticated API path. | RESOLVED iff current-commit focused Chromium evidence shows exact ordered visible IDs and selected IDs matching the rendered/checked cards, selection cleared after page or query change and empty state, and existing status-unchanged/focus assertions still pass. Evidence: `tests/ui-live.spec.js` plus the current GO/CFC checkpoint's run output. Otherwise UNRESOLVED. Direct-regression boundary: selection contents, reset behavior, task status, and keyboard focus in the M5-02 list path only. |

## Decision

RC-01, RC-03, and RC-04 are proven. RC-02 remains implemented but unproven for the exact ID handoff required by AC-02. The committed work therefore receives `CHANGES_REQUIRED` with one consolidated finding, CK-001.a. Control returns to human/planning authority under the bounded workflow; this review does not authorize remediation.