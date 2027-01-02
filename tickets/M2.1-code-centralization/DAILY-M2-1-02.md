# DAILY-M2-1-02 — one browser rich-content owner

- State: approved; batch 2; milestone M2.1-P02/C-02. Code baseline: https://github.com/mission-fsd-22/to-do-list at 1ce6543e850039f25a804cb5d5e99bf90859b2ad.
- Authority: [M2.1](../../contexts/implementation/milestones/M2.1-code-centralization.md), [audit C-02/C-06](../../evidence/DAILY-M2-1-audit/audit-report.md), [D-02/06/09/10](../../contexts/implementation/decisions.md), [set](README.md). Dependency: M2 closeout. Successor: 05; H-02 to editor/list.
- Activation: active-in-this-ticket. Reuse: RD-02 extract-shared; RD-06 keep-local server authority. Legacy: forbidden. SQL: not-applicable. Empty state: new task uses the existing empty Delta and no tasks shows existing empty list.

## Outcome and exact scope

Assign one browser module ownership of Quill asset loading, Divider registration, supported format list and browser Delta shape/content guard. src/ui/task-editor.js and task-list.js consume it. The editor retains toolbar, draft/history, save validation and asset-failure block. The list retains read-only preview, checklist actions and textContent fallback on asset failure. Server task-contract.js remains the write authority. No new format, persisted payload, Quill version/provider, UI screen or server validator change.

## Entrypoint, endpoint, handoff, expected use-path

UP-02: createTaskEditor and createTaskList receive existing task JSON content {format:'quill-delta',version:1,data:{ops:[...]}} from task-client. The shared browser owner exposes a documented empty-content factory, browser validity check, loader and one-time Divider/format setup. The editor calls them before opening/saving; the list calls them before preview/checklist rendering. Rejection of invalid Delta returns false/fallback; asset load failure rejects, with editor save disabled and list safe text fallback. H-02 is the validated browser Delta/Quill setup consumed by editor and list. Observable endpoint: editable Delta round-trip and safe preview/checklist or explicit failure UI. Production path is index.html → account-client → task-client → editor/list → shared owner → visible dialog/list. Evidence must show both consumers; no unit-only owner.

True path: editor and list import shared browser owner; remove duplicated Divider registration and format arrays, and the list→editor import for browser shared capabilities. Keep editor/list specific behaviors local. No dormant old loader. SQL classification: none; test data uses existing disposable fixtures and cleanup. First-use empty Delta stays the existing valid newline content, not a persisted seed.

## Security readiness and UI binding

SR-02 implement-now (D-06/09, OWASP ASVS browser/input/output, NIST SI): do not trust task content from browser or API; browser guard gates rendering/UX, server retains independent validation. Hostile Delta cannot execute script. SR-02b preserve-seam: local Quill asset failure remains visible and blocks editor save; list fallback uses textContent. No HTML export is trusted. The project visual contract is source-faithful M2: source #modal/#editor/ribbon and #tasks/detail/checklist, owned by task-editor and task-list. Desktop/mobile dialog, preview, expanded detail, empty/filled, invalid and asset-failure states are in scope. Shared region is rich content representation; editor toolbar/write and list read-only/checklist are explicit variants, not one generic dialog.

## Acceptance criteria and Review Contract

| AC / RC | Authority; PASS iff | Harness, observations, evidence; forbidden substitute and regression |
| --- | --- | --- |
| AC-01 / RC-01 | C-02: one browser owner serves loader, Divider, formats and Delta guard to both editor and list; duplicate declarations and list→editor shared-capability import are removed. | Static definition/import scan plus production browser exercise of both consumers; log module path. Unit-only proof fails. Direct regression: editor and preview. |
| AC-02 / RC-02 | M2/D-06: create/edit/preview/checklist preserves valid Delta after save/reload, rejects invalid/hostile shapes and executes no injected script; server still rejects invalid writes. | Chromium desktop/mobile plus API/DB round-trip and adversarial payload; compare content and no-script observation. A browser-only predicate cannot replace server enforcement. |
| AC-03 / RC-03 | D-09: failed local JS/CSS asset load blocks editor save with error, while list uses safe text fallback; retry path and read-only preview remain usable per existing behavior. | Playwright route abort and recovery, visible state and data before/after; source/current editor/list captures at equivalent states and viewports. Screenshot alone fails behavior. |
| AC-04 / RC-04 | D-10: lint, format and focused Chromium/DB checks pass on changed code; no migration or durable seed appears. | Separate command logs, source diff, fixture cleanup. Old M2 run alone fails. |

Record each UI source region → owner → AC → current screenshot/test and intentional differences (local Quill and MySQL). M3 filters and M4 Settings/theme are excluded. Stop if extraction changes the server/browser trust boundary or requires a new Quill distribution decision.
