# DAILY-M1-01 — runtime, account schema and quality entrypoints

- State: `approved`; batch 1; trace: M1-P01, REQ-06/12, SC-09.
- Code repository/commit used for planning: `https://github.com/mission-fsd-22/to-do-list` at `e768fb8a670628b377555edbdf3bf6f739e4fa03`.
- Authority: [M1 P01](../../contexts/implementation/milestones/M1-account-workspace.md), [D-01/D-03/D-04](../../contexts/implementation/decisions.md), [Stack v3](../../contexts/stack/stack-v3.md).
- Dependencies: none. Successor: 03 through `H-01`; 02–04 consume `H-02` quality commands.
- Activation: `active-in-this-ticket` for server health/configuration; account/session schema is consumed by 03. Legacy path: `forbidden`. SQL: `intended-migration` and `ephemeral-test-setup`; no production-data seed.

## Outcome and exact scope

Create the Node 24/Express 5 application start, MySQL 8.4/mysql2 connection and repeatable initial account/profile/session schema migration. Establish app file layout, environment configuration, health/error boundary, ESLint 10.17.0, Prettier 3.10.3, and Playwright 1.66.1 Chromium commands. Research and record session/cookie/credential and HTTPS configuration requirements for 03 before it starts. Keep secrets outside committed code. No auth behavior, UI, task schema, demo data, LAN activation, or framework switch.

## Entrypoint, endpoint, handoff and use path

- `UP-01`: local server start command (operator, environment variables for bind address/port/DB credentials; untrusted configuration checked at startup) → Express composition and mysql2 connection → reachable local health response with explicit ready/unavailable result. Missing/invalid config or DB outage must fail clearly, never claim readiness.
- `H-01`: 01 migration runner/DB connection → 03 account repository. Contract: account ID, unique normalized email, name, job title, server-held password hash, timestamps; session record binds opaque session identity to account ID and expiry/revocation. Exact table/column names belong to implementation, while identity and constraints are fixed. Schema migration is idempotent or tracks applied versions; no demo account. 03 proves actual account requests use it.
- `H-02`: package commands/config → 02/03/04 and 05: lint JavaScript app/server/test, format check app HTML/CSS/JS, Playwright Chromium test. The checked source scope excludes original prototype and Atlas artifacts. Each consumer reports its own changed-file outcomes.

## True path, SQL and initial state

One server-to-MySQL path is the operational path. No browser DB access or localStorage authority. `SQL-01` intended migration creates only account/session structures needed by 03. `SQL-02` ephemeral test DB/schema or rollback/fixture cleanup creates test users outside migration graph. No seed migration or conditional migration branch. `ES-01`: empty new DB has zero accounts/sessions; migration makes schema available, health does not invent a user; first registration in 03 is the first data handoff. DB failure leaves no reported successful write.

## Invariants, reuse and security readiness

`RD-05`: one DB connection/schema owner here, consumed by 03; no generic future task repository. `SR-01` (`implement-now`, D-01/D-03; ASVS data protection/configuration, OWASP misconfiguration, NIST CM/SC): secrets stay server-side and outside Git/browser responses, DB failures are observable, installed package versions/advisories recorded. `SR-04` (`preserve-seam`/`deferred-policy`, D-04): bind address, TLS termination, and cookie security settings remain explicit configuration; localhost may proceed, second-device access must wait for a trusted HTTPS decision. No new infrastructure provider is chosen here.

## Acceptance criteria and Review Contract

| AC / RC | Authority and PASS iff | Harness, observation, evidence and forbidden substitute |
| --- | --- | --- |
| AC-01 / RC-01 | M1-P01, Stack: a fresh environment starts the Express server against MySQL and reports ready only when DB is reachable. | Start command plus HTTP and DB probe; capture command, config keys (redacted), ready/outage result. A unit-only mocked connection is insufficient. |
| AC-02 / RC-02 | D-01, M1-P01: migration creates unique account email and session owner/expiry structure, is repeatable, and empty DB has no user. | Disposable MySQL migration run twice, inspect schema/constraints/count and outage behavior; record `SQL-01/02`, teardown. A persistent seed or test-only migration fails. |
| AC-03 / RC-03 | D-03: pinned quality tools and repeatable lint, format-check and Chromium test entrypoints work on their approved scopes. | Execute commands; record versions, exit codes and changed-file scope. A general build/test pass cannot replace each distinct command. |
| AC-04 / RC-04 | D-01/D-04: configuration never exposes secrets; localhost remains default; session/cookie/hash/TLS decision handoff to 03 is documented before 03 GO. | Inspect tracked config and HTTP errors, exercise missing values, record chosen contract and LAN gate. A printed secret or open LAN server fails. |

Direct regression: server boot, migration repeatability and quality commands. Every RC is binary; GO supplies actual file/command/evidence paths and CK verifies the committed code. No current UI screenshot is required.

## Hard stop and planning finding

If MySQL cannot be made available, 01 can prepare code but RC-01/02 remain unproven and 03 is not eligible. D-04 stays an explicit gate before LAN, not a localhost blocker. Any choice requiring a new stack/provider or altered account authority requires Implementation Context refresh.
