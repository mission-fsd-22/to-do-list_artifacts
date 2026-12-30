# M4.1 closeout — DAILY-M4-1

- Status: `achieved`.
- Milestone: [M4.1 — sentralisasi terarah setelah M4](../../contexts/implementation/milestones/M4.1-code-centralization.md).
- Code repository: `https://github.com/mission-fsd-22/to-do-list`; integrated reviewed commit `703343e3e552ed944153b86adeb163430e388c3b`. Code worktree clean at closeout.
- Artifact authority: [M4.1 ticket set](../../tickets/M4.1-code-centralization/README.md). DAILY-M4-1-01 through 03 are `approved`, each with CK-001 `PASS`.

## Close decision

M4.1 exit criteria are satisfied. Ticket 01 established one account row mapper and a private account transaction lifecycle while preserving the approved DTO, query semantics, and rollback behavior. Ticket 02 established explicit Settings result kinds and a shared danger color role in both themes. Ticket 03 independently accepted the integrated owner audit and preservation gate; RC-01–05 are `PROVEN`. The replaced duplicate account mapping/transaction blocks, Settings message comparisons, and danger literals have no active production caller. C-04/05/06 remain local and C-07 retains its prior owners. No CK findings or remediation remain open.

The integrated gate at the reviewed code commit passed lint, format, Chromium 38/38, and disposable MySQL/API tests. It covered account isolation, initial/empty and filled states, invalid sessions, 401/503, rollback faults, profile/theme/Delete All, discovery and task regressions, plus affected Settings/list/editor/dialog/drawer visual states at desktop/mobile in light/dark themes. The source HTML remained unchanged; intentional UI differences are recorded in the ticket 02 and 03 checkpoints. No new route, schema, migration, API shape, provider, or feature was introduced.

M5 consumes H-01 (`src/account-repository.js` profile mapper and account transaction), H-02 (`src/ui/settings-result.js` and Settings producer/consumer), and H-03 (`src/ui/daily.css` danger role). D-04 LAN/TLS, trusted second-device use, backup/restore, and final delivery acceptance remain M5 responsibilities. M4.1 does not claim their completion.

## Evidence binding

| Close condition | Record |
| --- | --- |
| Account repository owner accepted | [01 GO](../DAILY-M4-1-01/go-001.md), [01 CK PASS](../../feedback/DAILY-M4-1-01/ck-001.md) on `ab08d71879621925a247606ff0ba477b26faa828` |
| Settings results and danger role accepted | [02 GO](../DAILY-M4-1-02/go-001.md), [02 CK PASS](../../feedback/DAILY-M4-1-02/ck-001.md) on integrated commit `703343e3e552ed944153b86adeb163430e388c3b` |
| Integrated owner, functional, UI and quality gate accepted | [03 GO](../DAILY-M4-1-03/go-001.md), [03 CK PASS](../../feedback/DAILY-M4-1-03/ck-001.md), and [03 evidence](../../evidence/DAILY-M4-1-03-go-001/) on the same integrated commit |
| Source → owner → acceptance → evidence and deliberate differences | [Ticket-set UI ledger](../../tickets/M4.1-code-centralization/README.md) and [03 GO](../DAILY-M4-1-03/go-001.md) |

This closeout synchronizes ticket, milestone, readiness, and M5 handoff status. It changes no application code, database structure, query, or runtime behavior.

## Downstream routing clarification — Implementation Context v17

The M4.1 result and its reviewed evidence above remain unchanged. The earlier sentence assigning D-04 LAN/TLS, second-device use, backup/restore and final delivery acceptance to M5 described the handoff at closeout time. The active [Implementation Context index](../../contexts/implementation/index.md) now assigns those delivery concerns to M7-P01/P02/P03; M5 owns only the compact task cards, routes and selected-task actions described in its [needs-review draft](../../contexts/implementation/milestones/M5-task-cards-routes.md). This clarification changes no M4.1 `PASS` or application behavior.
