# DAILY-M2-05 — gate integrasi M2

- State: `approved` (CK PASS); batch 4; trace M2-P05, DEL-01, SC-01/03/04/05/10. Code baseline `56685ccb3a8edf79301b512fa762eb1aac24d1db` at `https://github.com/mission-fsd-22/to-do-list`.
- Authority: [M2](../../contexts/implementation/milestones/M2-task-lifecycle.md), [verification](../../contexts/implementation/verification.md), [D-01/02/06/09/10](../../contexts/implementation/decisions.md), [set](README.md). Dependency: 04 committed integrated handoff; previous owner tickets retain their own proof. Successor: M3/M4 after valid M2 closure.
- Activation: `not-applicable` (no runtime code capability). Legacy/SQL: not applicable; test fixtures remain ephemeral.

## Outcome and exact scope

Produce one aggregate M2 decision with fresh current-code evidence, reconciled source visuals, API/DB ownership, and explicit remaining gaps. Do not implement M3–M5 or repair an owner failure under this gate. A failed row returns to its implementation owner through authorized workflow; this ticket does not duplicate owner acceptance matrices.

## Entrypoint, endpoint, handoff and expected use-path

`UP-05`: local test/review operator → repeatable M1 commands and scoped M2 Playwright/API/DB cases → evidence ledger and gate report. Inputs are committed code revisions, disposable test accounts/tasks and source prototype hash; untrusted test environment state is recorded. Endpoint is PASS, needs-review or BLOCKED by named row, not a production API. Handoff to M3/M4 is task JSON/API/list/Delta/status contract plus exact gate evidence and unresolved exclusions. No runtime activation. First-use account with zero tasks must be included without seed; fixture data is cleaned.

## Invariants, security and UI

Preserve M1 account/shell/session behavior. Verify SR-01 owner/session isolation, SR-02 Delta validation/rendering/Quill advisory path, SR-03 write-failure state and SR-04 localhost-only boundary from owner evidence plus fresh aggregate scenarios. Source UI bindings UI-01/02/03/04: `#new/#modal/#editor`, `#tasks/.task-table/.preview-wrap`, M1 shell/header → 03/04 → their AC → current desktop/mobile comparisons. The gate records intentional source differences: backend/MySQL instead of localStorage/demo, local Quill assets instead of CDN, no M3 toolbar/filter/pager, no M4 Settings/dark theme/Delete All. It does not require evidence for excluded sections. A stable source screenshot may cite an immutable artifact commit/path/blob; current implementation screenshots and Playwright runs must be new at the evaluated code revision.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, evidence and forbidden substitute |
| --- | --- | --- |
| AC-01 / RC-01 | M2 exit: API/DB proves create/read/edit/Done/reopen/delete, validation, two-account isolation and concurrent distinct-account writes. | Fresh integration run with MySQL, account/task DB observations and owner ticket references. Unit-only pass fails. |
| AC-02 / RC-02 | M2/D-02: Chromium desktop/mobile proves empty/filled/Done/editor/validation/delete dialog, details/checklist and reload/login persistence; each source binding has owner/AC/evidence/difference. | Fresh screenshots and Playwright log with viewports/data state; screenshot alone fails functional row. |
| AC-03 / RC-03 | D-09/Project: advisory rechecked on installed Quill, local load/failure path and hostile Delta no-script behavior verified; DB outage cannot report success. | Package/version/advisory record, browser fault case and API/DB before-after. Mere absence of alerts fails. |
| AC-04 / RC-04 | D-10: lint, format, Chromium and DB commands pass on final M2 code and fixtures leave no durable test rows. | Separate command logs/exit codes, changed-file scope, migration inventory and cleanup check. Prior ticket runs alone fail current gate. |
| AC-05 / RC-05 | M2/M1: no M1 auth/shell regression; no M3/M4/LAN capability is claimed. | Browser/account regression, repository review and explicit gap/decision ledger. A generic PASS statement fails. |

Evidence `evidence/DAILY-M2-05-<checkpoint>/` and checkpoint links to each RC. Hard stop: any owner row failed or missing current evidence; gate records blocker and routes to owner, without rewriting its ticket or claiming full product delivery.
