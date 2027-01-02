# DAILY-TS-M1 — akun dan kerangka My Tasks kosong

- Status: `ready` untuk perencanaan eksekusi; setiap ticket berstatus `planned` hingga dipilih untuk GO.
- Source code repository: `https://github.com/mission-fsd-22/to-do-list`; source commit: `e768fb8a670628b377555edbdf3bf6f739e4fa03`.
- Artifact revision: v1. Milestone: `DAILY-IC-M1 / M1`.
- Authority: [Project v4](../../contexts/project/project-v4.md), [Stack v3](../../contexts/stack/stack-v3.md), [Implementation index](../../contexts/implementation/index.md), [M1](../../contexts/implementation/milestones/M1-account-workspace.md), [decisions](../../contexts/implementation/decisions.md), [verification](../../contexts/implementation/verification.md), and repository [AGENTS.md](https://github.com/mission-fsd-22/to-do-list/blob/e768fb8a670628b377555edbdf3bf6f739e4fa03/AGENTS.md). The UI source is `requirements/UI/daily-workspace-quill-v12.html`, SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.
- No predecessor milestone. The artifact repository was clean before creation; no pre-existing untracked paths under `tickets/`.

## Registry and order

| ID | Bounded outcome | State | Direct dependency | Batch |
| --- | --- | --- | --- | --- |
| [DAILY-M1-01](DAILY-M1-01.md) | Runtime, schema akun/sesi, quality commands | approved | none | 1, parallel with 02 |
| [DAILY-M1-02](DAILY-M1-02.md) | UI akses akun dan empty shell statis | approved | none | 1, parallel with 01 |
| [DAILY-M1-03](DAILY-M1-03.md) | Backend akun, sesi, profil | approved | 01 | 2 |
| [DAILY-M1-04](DAILY-M1-04.md) | Browser UI wired to real session | approved | 02, 03 | 3 |
| [DAILY-M1-05](DAILY-M1-05.md) | M1 evidence and gate decision | approved | 04 | 4 |

Current handoff: all five M1 tickets are approved and have CK-001 (`PASS`) reviews. DAILY-M1-05 checkpoint `go-001` at code commit `3808dcbed881e5029e764fca60479b4723c9b9dd` records localhost gate rows PASS and cross-device RC-05 BLOCKED. The milestone is closed for localhost scope; cross-device access remains deferred under D-04. Dependencies are interface gates; no ticket silently approves a predecessor.

## Entrypoint, endpoint, handoff and activation graph

`01` server/test commands → reachable server and empty account/session schema → `H-01` DB/runtime/configuration and `H-02` ESLint/Prettier/Playwright commands → `03` and code consumers. `02` browser route → static auth views and empty shell → `H-03` UI structure/state contract → `04`. `03` browser requests → server account/session/profile handlers → MySQL and safe responses → `H-04` account API/session contract → `04`, later task milestone. `04` browser actions → `H-04` → profile-backed empty shell and sign-out → `H-05` integrated app/evidence → `05`. `05` test/review entrypoint → M1 gate record; no runtime activation.

Activation: 01 server/runtime active, schema consumed by 03; 02 `preparation-only` visual state with immediate activator 04; 03 backend active through HTTP and DB; 04 integrated UI active; 05 not applicable. Production functions cannot have only a test caller. Handoff schemas and proof are in the owner tickets.

## Ownership and reuse decisions

- `RD-01` (`style-role`, `extract-shared`): source CSS lines 2, 31–35 supplies one approved light visual vocabulary for the auth card and shell. 02 owns scoped CSS variables, typography and controls; 04 consumes without restyling. Dark theme is reserved for Settings milestone. No existing app code exists.
- `RD-02` (`ui-region`, `extract-shared`): source line 36 has auth card variations `#welcome`, `#loginForm`, `#registerForm` sharing brand/card/frame; 02 owns one card contract, 04 binds real state/errors. Field layouts and per-form validation remain local variants.
- `RD-03` (`ui-region`, `extract-shared`): source line 36 `aside`, `#nav`, `.mobile-bar`, `main header` are one signed-in workspace region with desktop sidebar and mobile drawer variants; 02 owns it, 04 consumes it. Signed-out screens do not render it. Future task/Settings owners consume the M1 shell, with scope decided in a later Implementation Context.
- `RD-04` (`identifier-schema`, `keep-local`): browser form validation and server credential validation cross different trust boundaries. 02/04 may guide the user; 03 alone enforces account rules. No shared client/server validator is authorized.
- `RD-05` (`data-access`, `extract-shared`): 01 owns the MySQL account/session schema and DB connection contract; 03 is the only M1 business consumer. Later task ownership must be decided in its milestone, so no speculative generic repository is created.

Bounded discovery: repository contains requirements, `AGENTS.md`, and a standalone prototype, but no application code, components, tests, package config, or schema. Search covered affected source regions and direct planned consumers. There is no existing production capability to reuse.

## UI binding ledger

| Source section | Owner → consumer | Acceptance → evidence |
| --- | --- | --- |
| line 36 `#welcome`, `#loginForm`, `#registerForm`, `#authError`; CSS line 35 | 02 → 04 | 02 static layout/state screenshots; 04 live validation/errors and browser journey; 05 reviews differences |
| line 36 `aside`, `#nav`, `.mobile-bar`, `main header`; CSS lines 31–33; JS lines 50–53 | 02 → 04 | 02 responsive layout, drawer keyboard/focus; 04 signed-in profile/date/exit; 05 current screenshots |
| line 36 `#workspace`, `#tasks`, `#heading` | 02 → 04 | empty My Tasks view, no task controls; 04 real identity and empty state; 05 review |

Intentional source differences: demo label/account, localStorage, Settings, task overview/filter/pager/New task and editor are excluded from M1. The source places `Keluar` in Settings; 02/04 provide a scoped shell sign-out action so M1 can satisfy its exit flow without implementing Settings. These differences must appear in screenshot comparison notes. No source file is edited.

## Quality, security and feasibility

D-03 is the single tool policy. 01 owns ESLint 10.17.0, Prettier 3.10.3, Playwright 1.66.1 configuration and repeatable commands. Each code ticket checks its changed JavaScript with ESLint, changed app HTML/CSS/JS with Prettier, and relevant tests. Prototype and Atlas artifacts are excluded. No legacy baseline or exception exists.

Security readiness: `SR-01` secret/DB boundary (01), `SR-02` credentials/session/authorization (03), `SR-03` signed-out UI and response handling (04) are `implement-now` from D-01 and M1. `SR-04` LAN HTTPS/certificate is `deferred-policy` until D-04 is resolved before second-device access; 01 keeps network/cookie configuration separable and 05 records the gate. `SR-05` demo data migration is excluded by D-05. The scoped OWASP ASVS 5, Top 10 2025, NIST CSF 2 and SP 800-53 5.2 lenses add no independent product scope.

Expected use paths `UP-01`–`UP-04` are the four runtime paths in the graph. 05 checks their actual composition and fresh current-code observations. UI comparison may cite a committed, unchanged source baseline with artifact commit/path/blob SHA and source hash; every implementation-state screenshot and relevant Playwright run must be fresh at that ticket's code revision. MySQL availability is an entry prerequisite for 03/04; localhost is sufficient for their review. A second device with trusted HTTPS is unavailable/unknown, so 05 must not claim the full cross-device M1 gate until that evidence exists. This does not weaken the localhost acceptance rows.

P05 is a distinct aggregate gate outcome, not a blanket repair authorization. A failed owner row returns to that owner through the applicable GO/CK/CFC flow or an authorized amendment. No separate ticket exists solely for lint setup, duplicate review, or future task UI. Added validation cost of 05 is a consolidated fresh browser/backend/visual gate report; its user outcome is an auditable M1 decision.
