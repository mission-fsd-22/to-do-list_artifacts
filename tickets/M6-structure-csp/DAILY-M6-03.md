# DAILY-M6-03 — disposable test fixture and flow gates

- State: approved; CK-001 [PASS](../../feedback/DAILY-M6-03-ck-001.md); batch 2; M6-P03. Source: set [index](README.md), M6 A-06/C-01, D-15, D-10. Dependency: approved 01. Successors: 04/05/06 via H-M6-03. Activation: `active-in-this-ticket` in test composition. Reuse: R-M6-01 `extract-shared`; R-M6-03 `reuse-existing` for production contracts. SQL classification: `ephemeral-test-setup` only, with **unchanged existing SQL**; no intended migration or production data.

## Outcome and exact scope

Extract repeated disposable MySQL selection/start/migrate/stop and server lifecycle from `db-integration.js`, `task-contract-db.js`, `task-api-db.js`, `ui-live.spec.js` into one test-scoped fixture. Split the large Chromium spec by bounded auth/Settings, discovery/list, task route/action and visual flows without changing scenario contracts. Keep `npm test` and `npm run test:db` entrypoints, account isolation, source/current capture ability and serial execution on shared DB. Do not modify migrations, fixture SQL, assertions' user outcome, or production exports for tests.

## Entrypoint, endpoint and handoff

Caller: Playwright/Node test commands; inputs are test-only suite options (DB/server need, temp root, selected capture mode). Fixture returns a disposable DB/server handle with cleanup owned by `finally`/teardown; failure to start fails the suite and cleans partial resources. Endpoint: same test pass/fail semantics and removed temporary DB/process. H-M6-03 is the fixture contract and per-flow test command/capture mode consumed by 04/05/06. UP-M6-03: npm command→test fixture→migrations and ephemeral records→real API/browser scenarios→results and teardown. Supersede duplicate lifecycle blocks; no test helper is a production capability.

## Empty/initial state and security

First run against a fresh disposable DB applies the existing migration graph once; a new account has zero tasks, no hidden seed; first created task appears only for its owner. Failed setup, test assertion, or server start still tears down. SR-M6-01 `preserve-seam`: two-account isolation scenarios remain real server/DB checks; no client ID becomes authority. No UI implementation changes; relocated visual tests retain trace to source/M5 baseline.

## Acceptance criteria and Review Contract

| AC / row | PASS iff harness, observation and locator | Forbidden substitute / regression |
| --- | --- | --- |
| AC-01 / RC-01 (A-06/C-01) | Four named test entrypoints use one test-scoped lifecycle owner; a focused setup-failure/normal-teardown observation proves temp DB/process cleanup. Record occurrence search before/after. | Production helper/export or copied setup wrappers. |
| AC-02 / RC-02 (D-15, M6) | Migration inventory and fixture SQL diff are empty; disposable first-use and two-account tests show zero tasks initially, first create/read owner isolation, cleanup after run. | Durable seed migration, browser-only mock, or changed SQL without renewed gate. |
| AC-03 / RC-03 (A-06, M5) | `npm test` and `npm run test:db` pass serially on committed SHA; scenario inventory maps old tests to new flow specs, including source/current capture without baseline regeneration. | Reduced assertion coverage or parallel DB collision. |
| AC-04 / RC-04 (D-10) | `npm run lint` and `npm run format:check` pass, recorded separately under existing config. | Test pass as replacement for static checks. |

## Validation, evidence and hard stop

Record concise command exits, scenario inventory and cleanup log. No new screenshots unless a moved capture path itself fails; baseline objects are referenced, not copied. If fixture SQL must change to complete extraction, stop that portion and request revised schema/ERD/query confirmation; do not include it in this ticket.
