# DAILY-M6-06 — enforce proven CSP and integrate M6

- State: awaiting_review; batch 4; M6-P06. Source: set [index](README.md), M6 CSP-02–04/C-02–03, D-16, M5 closeout and M7-P03 handoff. Dependencies: approved 02/04/05; consume 03 gate. Successor: M6 closeout then M7-P03 via H-M6-06. Activation: `active-in-this-ticket` for CSP; integration evidence has no separate runtime activation. SQL: not applicable; no schema/query/fixture change. Reuse: R-M6-06 conditional focused extraction, R-M6-02/03 existing owners.

## Outcome and exact scope

Use 02's Report-Only ledger to select a policy supported by every in-scope flow, then replace report mode with an enforced `Content-Security-Policy` on document responses. Confirm no relevant violation in real Chromium auth, shell, Settings, list, editor and dialog paths, including local Quill formatting/checklist/divider/read-only/asset failure. Inspect C-02 overdue/calendar and C-03 badge role with actual consumers; extract only semantically identical shared contract/token and prove both consumers, otherwise record `keep-local` with concrete difference. Run one integrated current-commit quality/API/DB/UI gate and deliver scoped handoff to M7-P03. Do not enforce Trusted Types, add unsafe sources or broaden product scope.

## Entrypoint, endpoint and handoff

Caller: Express document response through 05 app composition, consumed by Chromium and 04 browser UI. Endpoint: enforced CSP header plus working route/UI/API flows; forbidden resource and unsafe inline probe are blocked/violate, legitimate resources load. H-M6-06 carries exact policy, violation/blocked-probe log, integrated test results, source→owner→AC→evidence ledger and accepted M5 differences to M7-P03. UP-M6-06: server→CSP middleware→document→one browser bootstrap/Quill→user-visible task workflow, with DB-confirmed results. Old report-only-only policy is retired; no second policy path. Unknown/empty task state retains existing UI; first task creation remains server-confirmed.

## Security, UI and reuse boundary

SR-M6-03 `implement-now`: enforce only after the report ledger is clean and without `unsafe-inline`/`unsafe-eval`; SR-M6-02 `implement-now`: HTML sink inventory still excludes user strings; SR-M6-01 `preserve-seam`: session-derived account authority survives integration. SR-M6-04 `deferred-policy`: Trusted Types and M7 HTTPS/device delivery remain outside this ticket. Shared shell/theme contract covers all routes; C-02 local card/date wording and detail metadata may stay local. Do not centralize same hex value without same semantic role. No production helper may have only a test consumer.

## Acceptance criteria and Review Contract

| AC / row | PASS iff harness, observation and locator | Forbidden substitute / regression |
| --- | --- | --- |
| AC-01 / RC-01 (D-16, CSP-02/04) | Live responses have one enforced header with no unsafe source; Chromium records zero relevant violations for listed real flows and Quill modes, and a controlled forbidden inline/resource probe is blocked. Exact policy and event ledger attached. | Report-Only header or isolated Quill probe alone. |
| AC-02 / RC-02 (CSP-03, SR-M6-02) | Changed sink inventory and adversarial account/task text show no user value in HTML string templates; safe text/validated Delta rendering remains. | CSP success as replacement for sink review. |
| AC-03 / RC-03 (C-02/03) | Candidate discovery rerun identifies two real consumers for each selected shared predicate/token; computed light/dark badge roles and overdue results match, replaced duplicate owner code is absent. If semantics differ, documented `keep-local` with direct checks satisfies this row without forced extraction. | Global utility or visually similar color alone. |
| AC-04 / RC-04 (M6 exit, D-10) | At one committed SHA, `npm run lint`, `npm run format:check`, `npm test`, `npm run test:db` all pass serially where DB is shared; failures are not hidden. Integrated route/API/DB/session/status/asset and representative mobile/desktop light/dark current observations map to owner ACs. | Replaying old screenshot matrix, mixing commits, or test-only integration. |
| AC-05 / RC-05 (AGENTS, M7 handoff) | Source region→owner→AC→current evidence ledger identifies intentional M5 source differences, immutable prior baselines by artifact commit/path/blob/original code SHA, and fresh enforced-policy observations. M7-P03 receives exact result and remaining limits. | Historical capture labeled current or unsupported PASS claim. |

## Validation, evidence and hard stop

Run the integrated commands once after final implementation state. Keep one command-result ledger, one CSP event log, one path/status summary, and representative current-only captures for affected regions; reference unchanged M5 baselines without recapture. CK inspects the committed path and reruns only an unproven row. If a relevant violation or broken flow persists, enforcement cannot PASS; repair in its owner or revise policy after a new Report-Only probe. A new data/query requirement reopens D-15 and blocks this ticket's affected work.
