# M5 closeout — DAILY-M5

- Status: `achieved`.
- Milestone: [M5 — compact task cards and task routes](../../contexts/implementation/milestones/M5-task-cards-routes.md).
- Code repository: `https://github.com/mission-fsd-22/to-do-list`; integrated reviewed commit `3e449d01d4c63d622acabe5e1617ec33c0473584`. The code worktree is clean at closeout.
- Artifact authority: [M5 ticket set](../../tickets/M5-task-cards-routes/README.md). DAILY-M5-02, 02-01, 03A, 03B, 03C and 04 are `approved`, each with a final CK `PASS`.

## Close decision

M5's exit criteria are satisfied. The approved compact cards, accessible date and badge layout, priority surfaces, visible-page selection, list/new/view/edit routes, shared confirmation modal, selected and detail status actions, and single/bulk deletion are integrated. The account-owned mutation and route workflows are covered by the accepted owner reviews and the integrated 04 gate. The source HTML remains unchanged; approved departures and the source → owner → acceptance → evidence mapping are recorded in the [04 GO checkpoint](../DAILY-M5-04/go-001.md). No owner finding remains open.

At the integrated commit, [04 CK-001](../../feedback/DAILY-M5-04-ck-001.md) marked all four RC/AC rows `PROVEN` and returned `PASS`. The committed [evidence manifest](../../evidence/DAILY-M5-04-go-001/README.md) records lint and format exit 0, Chromium 34 passed with five retired-path skips, a separate passing focused route/modal visual capture, and disposable MySQL/API tests exit 0. The initial capture-heavy Chromium timeout remains a diagnostic; the successful full and focused runs resolve the required observations. This closeout does not rerun tests or change code, schema, queries, migrations, or the source HTML.

M7-P03 receives the reviewed M5 card/route/action baseline and its exact SHA. M7-P01 still requires D-04 LAN/HTTPS and trusted second-device proof; M7-P02 retains backup/restore and operations proof. Physical-device, deployment, release, and M6 scope are not claimed by M5. M6 remains undefined, so M7's package map still needs reconciliation before its tickets are finalized.

## Evidence binding

| Close condition | Record |
| --- | --- |
| Compact cards and selection accepted | [02 CK-002 PASS](../../feedback/DAILY-M5-02-ck-002.md); [02-01 CK-001 PASS](../../feedback/DAILY-M5-02-01-ck-001.md) |
| Account-scoped selected mutations accepted | [03A CK-001 PASS](../../feedback/DAILY-M5-03A-ck-001.md) |
| Routes, form, detail and shared confirmation accepted | [03B CK-001 PASS](../../feedback/DAILY-M5-03B-ck-001.md) |
| Selected actions and list/detail deletion accepted | [03C CK-001 PASS](../../feedback/DAILY-M5-03C-ck-001.md) |
| Integrated M5 gate accepted at the closeout SHA | [04 GO-001](../DAILY-M5-04/go-001.md), [04 CK-001 PASS](../../feedback/DAILY-M5-04-ck-001.md), [current-code evidence](../../evidence/DAILY-M5-04-go-001/README.md) |
| Source → owner → acceptance → evidence and deliberate differences | [M5 ticket-set UI ledger](../../tickets/M5-task-cards-routes/README.md), [04 GO source matrix](../DAILY-M5-04/go-001.md#source--owner--acceptance--evidence-and-differences) |

The artifact repository had a clean index before this record. Pre-existing untracked 03B material was left untouched. This record and the status/handoff pointers are the only authored artifact paths in the closeout commit.
