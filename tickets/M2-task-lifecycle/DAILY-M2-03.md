# DAILY-M2-03 — dialog dan editor tugas

- State: `approved`; CK review: [ck-001](../../feedback/DAILY-M2-03-ck-001.md); batch 2 parallel-safe with 02; trace M2-P03, OUT-01, SC-01/10. Code baseline `56685ccb3a8edf79301b512fa762eb1aac24d1db` at `https://github.com/mission-fsd-22/to-do-list`. GO checkpoint: [go-001](../../checkpoints/DAILY-M2-03/go-001.md), reviewed code commit `7522bdb5dbdd05c8bfa3a763a50b44858c29aa0a`.
- Authority: [M2](../../contexts/implementation/milestones/M2-task-lifecycle.md), [D-02/06/09/10](../../contexts/implementation/decisions.md), [set](README.md), source HTML lines 2–4, 32, 36, 42–44. Dependency: 01 H-01b, M1 shell/tokens. Successor: 04 H-03.
- Activation: `preparation-only` editor visual/interaction seam, immediate activator 04. Legacy: `forbidden`. SQL: not applicable; browser fixtures only.

## Outcome and exact scope

Own one native dialog/editor component for create and edit variants, served in the M1 signed-in shell. It shows `＋ New task`, title/status/priority/start/due, created/modified/modified-by metadata, ribbon, Quill details/checklist, validation, cancel/save, focus and responsive states faithful to source. H-01b field shape is its handoff; no task API calls or production data fixture yet. 04 activates persistence and passes real tasks. Do not create list/filter/pager, Settings, dark theme, or localStorage task store.

## Entrypoint, endpoint, handoff and expected use-path

- `UP-03`: signed-in shell 04 → New task or Edit command → editor open with `{mode:'create'|'edit', task?: H-01b, profile}` from a server-confirmed account → native dialog `showModal()` → on submit emits validated draft `{title,priority,status,startDate,dueDate,content}` for 04; cancel/close emits no draft. Fixture caller is test-only in this ticket; no production save path is claimed before 04.
- H-03: 03 editor to 04 action callbacks: `onSave(draft)` resolves success or field/service error; `onCancel()` leaves task unmodified. 04 owns network and persisted state; editor retains open draft/error on failure. `task.id`, `accountId`, `modifiedByAccountId`, timestamps are never writable draft fields. Create defaults status TODO and start date to the browser-local calendar day; due date blank. Edit pre-fills saved fields and metadata. Valid priority required; title trim required; due before start rejected.
- Endpoint: 03 component renders accessible dialog and emits draft/cancel; 04 becomes real consumer and provides actual-use evidence. 03 fixture is isolated to Playwright/story state, removed from production composition by 04. No dormant production fallback.

## True path, initial state, reuse and security

One editor component for create/edit, with M1 light tokens and source modal/ribbon CSS. RD-01 reuse M1 header/sidebar, RD-04 shared editor owner; 04 consumes rather than duplicates. Initial blank editor has empty valid Delta and metadata `Set on save`; edit missing/invalid task cannot silently open blank create mode. Quill 2.0.3 is added as pinned npm dependency and served from local application assets, not source CDN; GO records installed package/advisory state. If editor assets fail, show source-consistent failure notice and disable Save. Render/set contents from validated Delta, never trust semantic HTML export. Block unsupported embeds/formats defined in 01, including image/video/formula; scriptable content does not execute. If this cannot be demonstrated, 04 activation stops for D-09 review.

SR-02 `implement-now` (D-06/D-09, ASVS browser/input, OWASP injection): no unsafe HTML export/DOM injection, Quill failure blocks save. SR-04 `preserve-seam`: do not modify M1 cookie/LAN. Accessibility: dialog title/controls labeled; focus moves to title on open and returns to triggering control on close; keyboard cancel/submit and mobile viewport work. Styles inherit M1 visual language, with source dialog width, property grid, footer, ribbon and <=700px changes. Intentional source differences are local Quill assets, no demo account and disabled save when load fails.

## UI binding

`UI-01` source line 36 `#new/#modal/#form/#title/.properties/.footer` and JS `open`/submit → editor owner → AC-01/02 → desktop/mobile dialog screenshots. `UI-02` `#ribbon/#editor`, `.ql-*`, `checkProgress` and JS line 43 → editor owner → AC-03/04 → formatting/checklist/failure screenshots. Shell/header is owned by M1; 03 consumes it and 04 proves integrated variation. Light theme only; dark theme M4.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, evidence and forbidden substitute |
| --- | --- | --- |
| AC-01 / RC-01 | D-02/M2: create/edit dialog hierarchy, labels, metadata, ribbon/footer and <=700px transform match source scope with M1 shell. | Chromium desktop/mobile comparable fixture screenshots plus DOM/state inspection; CSS-only inspection fails. |
| AC-02 / RC-02 | Project/M2: create default date/status, edit prefill, title/priority/date validation, cancel and focus behavior work; failure retains draft. | Playwright open/cancel/reopen, invalid submit, keyboard/focus, save error callback; screenshot validation. Fixture does not prove persisted task. |
| AC-03 / RC-03 | D-06/D-09: bold/list/checklist/divider and supported format Delta emerge from editor; unsafe embed/HTML export path is absent. | Browser Delta assertions and malicious-content no-script case; compare H-01b. String HTML tests alone fail. |
| AC-04 / RC-04 | D-09: pinned local Quill assets load without CDN and missing assets show error with Save disabled; advisory state recorded. | Offline/blocked-asset Chromium run, package/served asset inspection and advisory reference. A network-dependent success fails. |
| AC-05 / RC-05 | D-10: changed JS passes ESLint and changed app HTML/CSS/JS passes Prettier; scoped Chromium run passes. | Separate `npm run lint`, `npm run format:check`, `npm test` logs and changed paths. Tests do not substitute static checks. |

Direct regression: M1 auth/shell desktop and mobile, drawer/focus. Evidence `evidence/DAILY-M2-03-<checkpoint>/`, source screenshot can cite unchanged committed baseline, current editor captures must be fresh. Hard stop: Quill advisory/path cannot be bounded, or H-01b changes materially; 04 must not activate an unsafe editor.
