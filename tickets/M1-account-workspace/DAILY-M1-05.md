# DAILY-M1-05 — M1 verification and gate record

- State: `approved`; batch 4; trace: M1-P05, DEL-01, REQ-01/06/12. GO checkpoint: [go-001](../../checkpoints/DAILY-M1-05/go-001.md), CK review: [ck-001](../../feedback/DAILY-M1-05-ck-001.md), code commit `3808dcbed881e5029e764fca60479b4723c9b9dd`.
- Code repository/commit used for planning: `https://github.com/mission-fsd-22/to-do-list` at `e768fb8a670628b377555edbdf3bf6f739e4fa03`.
- Authority: [M1 exit gate](../../contexts/implementation/milestones/M1-account-workspace.md), [verification](../../contexts/implementation/verification.md), [D-02/D-03/D-04](../../contexts/implementation/decisions.md), repository `AGENTS.md`.
- Dependency: 04 accepted `H-05`, with 01–03 outputs intact. Successor: M1 gate and later milestone context refresh. Activation: `not-applicable` because this ticket creates an evidence/gate decision, not production runtime. Legacy/SQL/empty state: no new code path or schema; review `ES-03/04` through integrated evidence.

## Outcome and exact scope

Run and reconcile the complete M1 account/backend/UI evidence at one code revision, identify any source differences, and record whether M1's localhost and cross-device gates are met. Inspect actual entrypoint-to-endpoint paths `UP-01`–`UP-04`, configuration and quality commands. The result is a reviewable gate record in the 05 checkpoint with links to evidence, failures and responsible owner tickets. This ticket may add bounded test/evidence harness corrections required to collect frozen proof; it cannot silently repair production behavior, change requirements, implement tasks/Settings, or approve failed predecessor rows. Route a behavior failure to its owner GO/CK/CFC or an authorized amendment.

## Entrypoint, endpoint and handoff

Entrypoint: reviewer/operator executes pinned package commands against committed integrated app, disposable MySQL and Playwright Chromium on recorded desktop/mobile viewports. Inputs: test account credentials generated for isolated test use, browser/local clock and server configuration; production account data is not a fixture. Endpoint: M1 gate ledger with each row PASS/FAIL/BLOCKED, evidence locator and code SHA; no data mutation beyond cleaned test records. Handoff to later task planning: confirmed session-derived account owner contract, profile and shell ownership, exact environment and unresolved cross-device limitation. Evidence ordering is quality commands → backend/DB scenarios → browser scenarios/visual comparison → gate conclusion.

## Security, UI and evidence feasibility

`SR-01/02/03` are checked through their owner evidence and fresh direct regression probes where the integration could affect them. `SR-04` is the D-04 LAN/HTTPS gate: do not bind/open to a second device until trusted TLS, secure cookie and network configuration are decided and proven. If a second device/environment is unavailable, mark cross-device row BLOCKED and M1 full outcome `needs-review`; localhost rows still receive a decision. This known limitation is an explicit milestone gate, not a pretext to drop evidence or create a mock second device. Original HTML/source baseline remains untouched; source captures may be cited with artifact commit/path/blob SHA, while actual app screenshots and Playwright flows are fresh at the review code SHA. Record viewport, browser, font environment and data state.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, observations, evidence and forbidden substitute |
| --- | --- | --- |
| AC-01 / RC-01 | M1 verification: live register/login/reload/logout, empty account, duplicate/wrong credentials and stale session satisfy 03/04 contracts. | Fresh Playwright Chromium and live backend/MySQL run; link rows and outputs. Prior static fixture or suite summary alone fails. |
| AC-02 / RC-02 | D-01: two accounts and no-session/forged-session requests remain isolated; persisted account/profile returns in later session; failed DB write is not reported success. | Fresh backend DB probes and two-browser contexts; inspect DB/HTTP/UI observations and cleanup. DOM-only assertion fails. |
| AC-03 / RC-03 | D-02/AGENTS: scoped auth and empty shell desktop/mobile source mapping and intentional deviations are documented. | Fresh current-code screenshots plus stable source baseline identity, expected/actual/diff ledger, responsive/drawer/focus check. Do not require visual proof for future task/Settings areas. |
| AC-04 / RC-04 | D-03: approved lint, format-check and Chromium commands pass on scoped code and installed versions/advisories are recorded. | Distinct command logs/version output with code SHA. Build success is not a substitute. |
| AC-05 / RC-05 | D-04/M1: cross-device completion is claimed only after real second device reaches app over trusted HTTPS and session cookie is secure; otherwise the gap and gate status are explicit. | Network/TLS/cookie and second-device observation when available; otherwise BLOCKED row with environment/owner and `needs-review` M1 result. A localhost browser or HTTP LAN test is not equivalent. |

Direct regression covers only M1 surfaces. The gate record states owner and next action for each failure, without widening this ticket into a repair package. A successful 05 review is not itself an approval to start the later task milestone; its Implementation Context must be refreshed first.
