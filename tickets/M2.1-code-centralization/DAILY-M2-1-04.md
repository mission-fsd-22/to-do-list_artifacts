# DAILY-M2-1-04 — one scrim style token

- State: awaiting_review; batch 4; milestone M2.1-P04/C-04. Code baseline: https://github.com/mission-fsd-22/to-do-list at 1ce6543e850039f25a804cb5d5e99bf90859b2ad. GO-001 handoff code commit: 7e511fc6b3c062bcab434b1cd126508446bb634d.
- Authority: [M2.1](../../contexts/implementation/milestones/M2.1-code-centralization.md), [audit C-04/C-07](../../evidence/DAILY-M2-1-audit/audit-report.md), [D-02/10](../../contexts/implementation/decisions.md), [set](README.md), code AGENTS.md. Dependency: M2 closeout. Successor: 05; H-04 to three CSS consumers.
- Activation: active-in-this-ticket. Reuse: RD-04 extract-shared; RD-07 reuse-existing shell. Legacy: forbidden. SQL/empty state: not-applicable; UI still checks zero-task drawer/editor states.

## Outcome and exact scope

Define one semantic scrim color token in src/ui/daily.css, the M1 style owner, and use it for mobile drawer backdrop, task-editor dialog backdrop and task-list delete dialog backdrop. Preserve computed #161b1766 color, stacking, focus, close behavior and light-theme appearance. Do not change unrelated priority colors, Settings/dark theme, layout or DOM. This is one small owner change with three consumers; a separate token-only ticket would be a disconnected fragment.

## Entrypoint, endpoint, handoff, expected use-path

UP-04/H-04: index.html loads daily.css before task-editor.css/task-list.css. The daily.css token is available to drawer rule and both dialog::backdrop rules. Browser CSS cascade resolves it to the existing rendered color. Inputs are the unchanged CSS/DOM state and responsive viewport. Endpoint is a visible mobile drawer, editor dialog or delete dialog with the same scrim; invalid/missing token must not silently change color. Production caller is the existing page stylesheet load, consumer is each rendered overlay. Remove all three raw scrim declarations; no fallback duplicate literal. No runtime data or SQL.

## UI and security readiness

Source HTML mobile aside/drawer CSS at max-width 700px, dialog::backdrop, #modal editor and delete confirmation map to daily.css token and their existing area owners. Shared contract: scrim visual role and computed color only. Variants: drawer is mobile with inert/focus handling; editor and delete are separate dialogs with distinct controls. Source/current screenshots compare equivalent empty/filled task states and viewport; M3 filters, M4 theme/Settings excluded. SR-04 minimal-relevance: CSS token does not alter authority/data. Preserve interaction seam: overlay must not expose background actions or break focus/close behavior inherited from M1/M2.

## Acceptance criteria and Review Contract

| AC / RC | Authority; PASS iff | Harness, observations, evidence; forbidden substitute and regression |
| --- | --- | --- |
| AC-01 / RC-01 | C-04: one daily.css token feeds all three scrim rules, no raw #161b1766 copies remain in those rules, and computed colors equal the pre-change value. | Scoped CSS scan plus Chromium computed-style/cascade inspection for drawer, editor and delete. Text scan alone fails rendered result. |
| AC-02 / RC-02 | D-02/AGENTS: desktop/mobile overlay appearance and open/close/focus behavior stay source-faithful for affected states, including narrow mobile drawer. | Fresh source/current captures and Playwright flow with recorded viewports, state, visual differences and focus/close result; screenshot alone fails interactions. Direct regression: M1 shell, M2 dialogs. |
| AC-03 / RC-03 | D-10: lint and format checks and focused Chromium cases pass at ticket commit. | Command logs with exit codes and changed-file scope; prior gate logs fail. |

Stop if the change requires a theme policy or altered overlay hierarchy; those decisions belong to M4/planning.
