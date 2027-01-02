# CK-001 — DAILY-M2-1-04

- Result: `CHANGES_REQUIRED` (first review).
- Batch `4`. Frozen [ticket](../tickets/M2.1-code-centralization/DAILY-M2-1-04.md); reviewed [GO-001](../checkpoints/DAILY-M2-1-04/go-001.md), state `awaiting_review`, internal readiness `READY_FOR_CK`.
- Code repository `https://github.com/mission-fsd-22/to-do-list`, reviewed commit `7e511fc6b3c062bcab434b1cd126508446bb634d`; `HEAD` matches and worktree is clean.
- Artifact repository `https://github.com/mission-fsd-22/to-do-list_artifacts.git`; pre-write commit `f2689443866ebb4542866a1aaa7326ca98da34df`; index and worktree clean before this review.

## Review Contract

| Row | Ticket authority | Independent review and evidence | Outcome |
| --- | --- | --- | --- |
| RC-01 | AC-01 / C-04: one `daily.css` token feeds all three scrim rules, raw duplicate declarations are removed, and computed color remains `#161b1766`. | Inspected the committed CSS diff. `body` owns `--scrim: #161b1766`; the mobile drawer, editor backdrop, and delete backdrop each use `var(--scrim)`. No fallback literal exists. The static scan is artifact commit `48021bdfeee493649ddc10b41dfd9fc334325894`, `evidence/DAILY-M2-1-04-go-001-static.log` (blob `543f180964573180d90e6e6b5a18d33c160c029a`). Focused Chromium evidence checks computed `rgba(22, 27, 23, 0.4)` in both viewports (blob `3f7bf808b7d709bc44c2f265b66d9088c64994c1`). | PROVEN |
| RC-02 | AC-02 / D-02 / AGENTS: affected desktop/mobile overlay appearance and open/close/focus behavior remain source-faithful, including the narrow mobile drawer. | Inspected the production CSS and test caller paths. The focused Chromium case opens the real mobile drawer, editor and delete dialog; checks computed backdrop color, inert/focus, Escape or cancel close behavior, and restored focus. The submitted source/current captures include filled desktop/mobile editor states, filled mobile drawer, and current delete dialog. Inspected source/current mobile drawer and desktop editor captures; the scoped scrim and overlay treatment are consistent. Surrounding approved M1/M2 shell differences are outside this ticket's layout scope. Focused evidence: artifact commit `48021bdfeee493649ddc10b41dfd9fc334325894`, `evidence/DAILY-M2-1-04-go-001-chromium-focused.log` (blob `3f7bf808b7d709bc44c2f265b66d9088c64994c1`); captures are under `evidence/DAILY-M2-1-04-go-001/` at the same artifact commit. The source HTML hash matches the ticket set binding and the file is unchanged. | PROVEN |
| RC-03 | AC-03 / D-10: lint, format, and focused Chromium checks pass at the ticket code revision. | The submitted lint (`ff30aee3b0b57931cd523bde93564a4617351e65`), format (`2970f5a99278ba8ffbf7f71b4b9943a5ffea2ead`), and Chromium logs (`3f7bf808b7d709bc44c2f265b66d9088c64994c1`) record passing outcomes. However, none identifies reviewed code commit `7e511fc6b3c062bcab434b1cd126508446bb634d`. The static log (`543f180964573180d90e6e6b5a18d33c160c029a`) explicitly says `Code HEAD before commit: d8cd892aa801ec95f5c2e3f66d203d7c6e2aaaa8`. Thus these results do not establish the ticket-required validation at the reviewed code revision. | IMPLEMENTED_UNPROVEN; finding `CK-001` |

## Frozen Finding Closure Matrix

### CK-001 — RC-03 validation is not bound to the reviewed commit

Ticket authority: AC-03 / D-10 in the frozen DAILY-M2-1-04 ticket requires lint, format, and focused Chromium cases to pass at the ticket code revision.

Unsatisfied evidence: the GO logs show passing commands but do not identify reviewed code commit `7e511fc6b3c062bcab434b1cd126508446bb634d`; the static log instead identifies parent `d8cd892aa801ec95f5c2e3f66d203d7c6e2aaaa8` as `Code HEAD before commit`. No current-commit validation record is submitted.

Observable correction: run the ticket-required lint, format, and focused Chromium commands with the reviewed commit checked out, and submit command logs that explicitly identify that exact commit and passing outcomes. This finding requests evidence for the existing acceptance row; it does not authorize a code or policy change.

#### CK-001.a — prove RC-03 on the reviewed code commit

- Exact ticket authority: DAILY-M2-1-04 AC-03 / D-10, RC-03.
- Unsatisfied evidence: current submitted logs are not bound to reviewed commit `7e511fc6b3c062bcab434b1cd126508446bb634d`.
- Required observable state: `npm run lint`, `npm run format:check`, and `npx playwright test tests/ui.spec.js --project=chromium -g 'shared overlay scrim'` all exit successfully while code `HEAD` is `7e511fc6b3c062bcab434b1cd126508446bb634d`.
- Binary closure oracle: **closed** only when a new evidence record names that exact code commit, records each of the three commands and exit code 0, and the evidence is retrievable from the artifact repository. Otherwise **open**.
- Direct-regression boundary: the three CSS owners and `tests/ui.spec.js` changed by the reviewed commit; verify the named lint/format scopes and both focused desktop/mobile Chromium scrim cases. RC-01 and RC-02 remain proven and are not reopened absent a direct regression in those behaviors.

## Use path and UI source binding

Independently traced `src/ui/index.html` stylesheet order through `daily.css`'s body token to the mobile drawer rule and the editor/delete `::backdrop` rules, then to the three rendered consumers. The committed diff removes each raw scrim declaration and adds no alternate token path. The ticket's source bindings are the mobile aside/drawer → `daily.js` / `daily.css`, editor dialog → `task-editor.js` / `task-editor.css`, and delete dialog → `task-list.js` / `task-list.css`; the submitted source/current captures and focused UI evidence correspond to these affected areas. No database, query, schema, or migration work is in scope or present.

## Decision

`CHANGES_REQUIRED` for DAILY-M2-1-04. RC-01 and RC-02 are proven. RC-03 remains unproven because the required checks are not tied to the reviewed code commit. The single admissible remediation target is frozen as `CK-001.a`; closure must follow its binary oracle. This first review does not authorize remediation or successor ticket work.
