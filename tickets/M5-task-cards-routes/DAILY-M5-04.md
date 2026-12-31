# DAILY-M5-04 — integrated M5 acceptance gate

- State: `approved` after [CK-001 PASS](../../feedback/DAILY-M5-04-ck-001.md), reviewing [GO-001](../../checkpoints/DAILY-M5-04/go-001.md) at integrated code commit `3e449d01d4c63d622acabe5e1617ec33c0473584`; batch 4; M5-P04; code repository `https://github.com/mission-fsd-22/to-do-list`, baseline `703343e3e552ed944153b86adeb163430e388c3b`. This status update changes no ticket scope or acceptance criteria.
- Authority: [set](README.md), M5 exit gate, D-10/11/12/13, P01 closure, Project/Stack v4, source HTML and AGENTS.md. Dependencies: accepted 02, 03A, 03B, 03C; successor: M7-P03 after M5 closeout.
- Activation: `not-applicable`, verification-only; no production component. Reuse: consume RD-M5-01..06. Legacy: forbidden. SQL: not-applicable; inspect migration inventory. Empty: verify ES-M5-02/03A/03B/03C on integrated code.

## Outcome, entrypoint, endpoint and handoff

At one exact integrated code SHA, run current quality, Chromium and disposable MySQL/API checks, compare the in-scope UI with the immutable source and P01 reviewed departures, and record per-row source → owner → AC/RC → evidence. Entrypoint: operator/test commands against the integrated app and disposable database with comparable account/task fixtures. Endpoint: bounded PASS/FAIL gate ledger with current screenshots, test logs, code SHA, deliberate source differences and unresolved rows routed to the single owning ticket. `H-M5-04` to M7-P03 is the reviewed card/route/action regression baseline; it does not claim physical device, LAN/HTTPS, backup, release or M6 scope. `UP-M5-04`: committed integrated app → Playwright/API/DB/quality commands → evidence ledger → CK/M7. No runtime activation claim and no repair code in 04.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, evidence, forbidden substitute and regression |
| --- | --- | --- |
| AC-01 / RC-01 | D-11/P01/AGENTS: `/` and new/view/edit route UI satisfy source-preserved shell/filter/editor contracts plus documented card/route/modal departures in empty, filled, selected, filtered, validation, error, dialog, theme and responsive states | Fresh Playwright Chromium 320/390/700/1280 where relevant, both themes, same disposable records, screenshots compared with source/P01; selector→owner→AC→evidence/difference matrix. Old preview alone forbidden. |
| AC-02 / RC-02 | D-11/12/13/Project: complete create/edit/detail/status reversal/selected Done/Delete/single Delete/cancel/history/401/404 flow reaches account-owned persisted results and never crosses accounts | `npm test`, `npm run test:db`, two-account disposable MySQL, direct URL/refresh/Back/Forward and stale IDs; code-bound API/row/UI evidence. Component-only or mock-only proof forbidden. |
| AC-03 / RC-03 | D-10: lint and format checks pass at exact integrated SHA; migration graph unchanged and no localStorage/demo fallback or duplicate modal/table action path survives | `npm run lint`, `npm run format:check`, migration inventory, scoped code-path inspection and logs. Prior-ticket screenshots alone forbidden. |
| AC-04 / RC-04 | M5 handoff: every ticket AC/RC has current evidence or an explicit failed owner row; M7 receives exact SHA, differences and limits; no release/device-two claim | Ledger links GO/CK, source comparison, commands and screenshots. Report failure to 02/03A/03B/03C owner without implementing it here. |

## Readiness and stop

Security readiness: verify SR-M5-01..05 through their owner rows; no new security policy. Existing visual language and source-faithful shared shell are the UI baseline; selected P01 list/route studies define only approved differences. If an owner fails, mark 04 blocked and route correction to that owner under its frozen contract. If the correction needs changed schema/query/architecture, return to planning and the AGENTS.md approval gate.
