# DAILY-M6-01 — freeze M6 ownership and proof map

- State: approved; CK-001 [PASS](../../feedback/DAILY-M6-01-ck-001.md); batch 1; M6-P01. Source: set [index](README.md), M6 audit A-00–06/C-01–07/CSP-01–04, M5 closeout, D-15/D-16. Dependency: M5 closeout. Successors: 02–06 via H-M6-01. Activation: `not-applicable` (planning artifact). Reuse: R-M6-01–06 are decisions to freeze. Legacy/SQL/empty state: not applicable; no runtime or data changes.

## Outcome and exact scope

Produce one compact ownership table and path ledger for the proposed browser/HTTP/test moves, a UI source-region/state map, CSP probe plan, and per-owner evidence budget. Inspect current imports, `package.json`, `src/ui/index.html`, `express.static`, Quill asset URL, direct test imports, and the three production `style=` attributes. Record old→new path, owner, consumer and expected 200/404 result. Resolve whether 04/05 can edit independently after 03. Do not edit source, SQL, prototype, or run a full screenshot matrix.

## Entrypoint, endpoint and handoff

Caller is the M6 ticket workflow using the audit and accepted M5 contracts (trusted planning input, not runtime input). Endpoint is a committed matrix document under this ticket's planning evidence with explicit owners, path URLs, state probes and unknowns. H-M6-01 transfers that document to 02–06; each successor consumes only its rows. Expected use path UP-M6-01: audit/source inspection → scoped map → implementer/checkpoint review. No production function is claimed.

## Invariants, exclusions and reuse

One browser bootstrap, one shared shell with route variants, one server app composition, one disposable test lifecycle. Preserve R-M6-03 existing owners, R-M6-04/05 trust/lifecycle differences; C-02/03 remain conditional until rendered/semantic proof. The map must not impose new product behavior, SQL, fixtures or CSP enforcement. No compatibility path is authorized.

## Acceptance criteria and Review Contract

| AC / review row | PASS iff required observation and evidence | Forbidden substitute / direct boundary |
| --- | --- | --- |
| AC-01 / RC-01 (M6 A-00–06) | Path ledger identifies each moved or retained production/test file, URL/import consumer, bootstrap/static/Quill path, 200/404 probe, producer and successor; source inventory and document link attached. | Folder sketch alone; no code edit. |
| AC-02 / RC-02 (AGENTS, M6 UI map) | Each affected source region and M5-approved route variant maps to one implementation owner, states, widths/theme where relevant, acceptance owner and current/baseline evidence plan. | Full-prototype obligation or generic “visual regression” row. |
| AC-03 / RC-03 (M6 CSP, D-16) | Report-Only→enforce probe scenarios name auth, shell, Settings, list, editor, dialog, Quill modes, style and HTML sinks, header/violation observations; policy remains candidate. | Treating audit probe as production PASS. |
| AC-04 / RC-04 (D-15, evidence budget) | Data boundary explicitly stays unchanged; test fixture SQL unchanged; each successor has a bounded command/capture plan and required fresh versus reusable evidence identified. | New SQL/fixture behavior or repeated M5 gallery. |

## Security, UI, validation and hard stop

SR-M6-01–04 are mapped to successor owners in the ledger; 01 implements no control. Frontend mode is established visual contract, planning only. Review the document against code paths and existing artifact references; no Playwright run is required for this planning ticket. If a necessary owner/API/query boundary cannot be assigned from D-15, mark the set not-ready and refresh context before 02–06.
