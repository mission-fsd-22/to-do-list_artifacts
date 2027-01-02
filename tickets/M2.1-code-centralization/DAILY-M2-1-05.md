# DAILY-M2-1-05 — integration and audit gate

- State: approved; batch 5; milestone M2.1-P05. Code baseline: https://github.com/mission-fsd-22/to-do-list at 1ce6543e850039f25a804cb5d5e99bf90859b2ad.
- Authority: [M2.1](../../contexts/implementation/milestones/M2.1-code-centralization.md), [Stack v4 audit method](../../contexts/stack/stack-v4.md), [audit](../../evidence/DAILY-M2-1-audit/audit-report.md), [D-01/02/06/09/10](../../contexts/implementation/decisions.md), [set](README.md). Dependency: accepted 01–04 outputs at one integrated code commit. Successor: M2.1 closeout, then downstream M3/M4 may consume reconciled seams under their own gates.
- Activation: not-applicable, review/evidence only. Reuse: RD-01–07 verification. Legacy: forbidden. SQL: ephemeral-test-setup only; no durable migration/data. Empty state: fresh zero-task account and signed-out state included.

## Outcome, entrypoint and endpoint

Deliver one decision on the combined M2.1 implementation. Operator inputs are the exact integrated code commit, accepted owner checkpoints/CK, source prototype hash, audit script/configuration and disposable test environment. Run the bounded Stack v4 discovery method again, inspect every C-01–04 definition and direct consumer, then run D-10 commands and scoped UI/API/DB regressions. Endpoint is a gate record with PASS, needs-review or BLOCKED per row and a handoff of actual shared-contract owners to downstream planning. It creates no production capability and performs no owner repair.

UP-05: operator → audit script/rg and npm checks → evidence ledger → milestone gate. The code commit must match all fresh implementation observations. Stable source screenshots may reference immutable artifact commit/path/blob; current app screenshots and tests are newly captured at this commit. No old M2 gate result substitutes for current runs.

## Acceptance criteria and Review Contract

| AC / RC | Authority; PASS iff | Harness, observations, evidence; forbidden substitute |
| --- | --- | --- |
| AC-01 / RC-01 | Stack v4/M2.1: rerun discovery on integrated commit; C-01–04 old copies absent, all named consumers use single owners, C-05/06 remain local for their distinct contracts, C-07 shell reused. | Exact script/rg commands, new JSON/report, definition/call/selector inventory and diff against audit baseline. A clone count alone fails semantic review. |
| AC-02 / RC-02 | M2.1/D-01/06/09: account/task HTTP, Delta editor/preview/checklist/asset failure, status transitions, two-account ownership, failed writes and no-script behavior pass. | Fresh Chromium and disposable MySQL/API logs with before/after observations. Owner PASS alone fails aggregate gate. |
| AC-03 / RC-03 | D-02/AGENTS: affected welcome/login/My Tasks shell, drawer, editor and delete states remain source-faithful at desktop/mobile; binding UI-01–03 has owner→AC→evidence and intentional difference ledger. | New current captures and interactions at integrated commit, comparable source state/viewport, computed scrim. Out-of-scope M3/M4 screens require no capture. |
| AC-04 / RC-04 | D-10: npm run lint, npm run format:check, npm test and npm run test:db pass; migration inventory remains 001/002; test data and triggers are cleaned. | Four separate current command logs/exit codes, migration diff and disposable fixture cleanup. Previous ticket logs alone fail. |
| AC-05 / RC-05 | M2 closeout: no new route, schema, provider, LAN access, M3 filter or M4 Settings/theme; M1 auth/shell and M2 task API contracts remain reachable. | Source/route/migration inventory plus browser/API regression and exact exclusions. A summary assertion without paths fails. |

Security readiness review references SR-01/02/03 owner evidence and SR-04 visual boundary; it adds no new policy. A failed row records its owner and evidence gap for authorized repair, without silently modifying the frozen owner ticket or claiming milestone achieved. All GO/CK evidence locators must identify code and artifact commits.
