# Supporting Project Context v2

Request: [project-v2.md](project-v2.md)

- Format: `create-project-context@v3`
- Readiness: `needs-review`
- Source code repository: `https://github.com/mission-fsd-22/to-do-list`
- Source code commit: `0a9e0bbfc7ec5658c2d7345b6533db9172d1a5d7`
- Tracked requirement: `C:/Workspace/to-do-list/requirements/requirements.md`, Slides 3–5.
- User-supplied UI evidence: `C:/Workspace/to-do-list/requirements/UI/daily-workspace-quill-v12.html`, untracked in the code working tree; SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.
- Revision reason: the user identified the authored UI as additional project context. Its account model, task dates, overdue classification, task details, and navigation materially broaden the v1 product boundary and workflow. The v1 pair is preserved in [history.md](history.md).

## Decisions and claim states

| Claim | State | Source and effect |
| --- | --- | --- |
| Mobile-responsive task application and required core controls | documented | Requirements Slides 3–5; retained from v1. |
| User-supplied UI is additional context for the request | user-intent | User's current message naming `daily-workspace-quill-v12.html`; authorizes its use as project evidence, though not every prototype detail is necessarily a delivery commitment. |
| Self-registration, sign-in and sign-out; name, email, job title, password | documented UI | UI lines 36, 55–63; supplies a concrete interpretation of “mengenali user.” |
| Tasks belong to the signed-in user | documented UI | UI lines 37, 40, 44; task views and Delete All filter by `userId`. |
| Task has title, rich detail, priority, start date, due date, status, and timestamps | documented UI | UI lines 36, 40–44; expands the task model. |
| Overdue means unfinished task with due date before today | documented UI | UI line 37; resolves the optional overdue mechanism as present in the authored UI. |
| Delete All deletes all statuses of current user's tasks | documented UI | UI line 44; resolves the prior deletion-scope question in the prototype. |
| My Tasks and Settings are sidebar destinations | documented UI | UI lines 36–37; provides navigation direction. |
| Data persists in browser localStorage; JSON export exists | observed UI | UI lines 37 and 44. This describes the current prototype, not the confirmed cross-device delivery target. |
| Cross-device account, profile, and task access | user-intent | User annotation 3 on the prior response: data must be available when the user signs in from another device. The UI's browser-local storage does not satisfy this target. |
| Separate Done column | user-intent | User annotation 2 on the prior response selects Done over the UI's Completed filter. The original requirements also name a Done column. |
| JSON export behavior | observed UI | UI line 44 downloads `daily-workspace.json` containing the active user's profile and tasks, excluding password hash and salt. No import or cross-device retrieval is implemented by this control. User annotation 1 asks what it is; this option is kept out of the request until its delivery scope is confirmed. |
| Delivery-review exit and exception authority | unknown | Neither source establishes who may accept/defer a deficiency or when review closes. |

## Trace map

IDs retained from v1 keep their meanings. New records start after the existing IDs.

| ID | Statement in request | State and source | Links |
| --- | --- | --- | --- |
| OUT-01 | Users record and organize tasks | documented; requirements and UI | DEL-01 |
| OUT-02 | Users recognize current and completed work | documented; requirements and UI | DEL-01 |
| OUT-03 | Users remove tasks | documented; requirements and UI | DEL-01 |
| OUT-04 | Users access their own personal task space | documented UI; lines 36–44, 55–63 | DEL-01 |
| DEL-01 | Mobile-responsive Daily task application with cross-device account and task access | documented requirements and UI plus user annotation 3 | OUT-01, OUT-02, OUT-03, OUT-04 |
| REQ-01 | Profile name/job title and day/date display | documented; requirements and UI | DEL-01 |
| REQ-02 | Create task with priority and initial date | documented; requirements and UI | DEL-01 |
| REQ-03 | View work for a particular day | documented; requirements and UI | DEL-01 |
| REQ-04 | Checkbox, crossed-out title, Done column | documented requirements plus user annotation 2 | DEL-01 |
| REQ-05 | Delete one task and Delete All | documented; requirements and UI | DEL-01 |
| REQ-06 | Register, sign in/out and isolate users' tasks | documented UI; lines 36–44, 55–63 | DEL-01 |
| REQ-07 | Start/due dates, title/details, edit, and validation | documented UI; lines 36, 40–44 | DEL-01 |
| REQ-08 | Today, Upcoming, Done, Overdue, search, filters, sort | documented UI plus user annotation 2 | DEL-01 |
| REQ-09 | Profile settings and theme | documented UI; line 44 | DEL-01 |
| REQ-10 | Access the same account, profile, and tasks from another device | user-intent; annotation 3 | DEL-01 |
| SC-01 | Saved task appears with priority and date | documented; requirements and UI | OUT-01; REQ-02, REQ-07 |
| SC-02 | Work for a selected day is discoverable | documented; requirements and UI | OUT-02; REQ-03, REQ-08 |
| SC-03 | Completed task is crossed out and visible in Done column | documented requirements plus user annotation 2 | OUT-02; REQ-04 |
| SC-04 | Single and mass deletion remove intended user's tasks | documented; requirements and UI | OUT-03; REQ-05, REQ-06 |
| SC-05 | Two users see their respective tasks, including after sign-in from another device | documented UI plus user annotation 3 | OUT-04; REQ-06, REQ-10 |
| SC-06 | Unfinished task past its due date is discoverable as Overdue | documented UI; line 37 | OUT-02; REQ-08 |
| SC-07 | Same user's profile and tasks are available after sign-in from another device | user-intent; annotation 3 | OUT-04; REQ-10 |

## Probing and coverage

| Heading | Assessment | Evidence and remaining gap |
| --- | --- | --- |
| Context | partial | Cross-device access is now explicit. The existing operating problem and whether JSON export remains in delivery scope are not established. |
| Stakeholders and Governance | partial | A personal account path and user ownership are evident. No project review/exception authority is established. |
| Visi Produk | to-confirm | Cross-device access and Done presentation are confirmed. User has not confirmed whether all other UI features are intended delivery scope. |
| Definisi Domain | satisfied for candidate | Account/Profile and Task are defined with their supported relationships and dates. |
| Business Workflows | partial | Main lifecycle, cross-device access, overdue, deletion, and navigation are described. The UI still implements a Completed filter rather than the requested Done column. |
| Success and Acceptance | partial | Observable user scenarios are available; delivery-review closure is not agreed. |

Probe: Inspect the UI's registration, login, task-filter and delete handlers (lines 37, 44, 55–63). Finding: the prototype answers the earlier identity, date/overdue, and Delete All questions at behavior level. Proposal: use those as candidate project direction, subject to confirmation that they are intended delivery scope.

Probe: Compare the requirements' Done column with the UI's Completed filter (Slide 4 versus UI line 37). Finding: both expose completed work, but the presentation differs. User annotation 2 settles the target as a Done column; the UI remains an implementation gap against that target.

Probe: Inspect persistence and export (UI lines 37, 44). Finding: data is browser-local and exportable as JSON; export excludes password hashes and salts and has no companion import. User annotation 3 settles the target as cross-device account and task access. The current UI mechanism does not provide that result.

## Pending confirmations

1. **Vision and scope:** Is the UI's rich task detail, search/filter/sort, theme, and JSON export intended as delivery scope, or are some elements only prototype examples? JSON export has been explained in the review but not yet explicitly confirmed. This affects outcomes, deliverable and acceptance.
2. **Delivery-review exit:** Which evidence closes review, and who can accept or defer an in-scope deficiency? How should new feature requests be handled? This is required for `ready` status.

## Review proposal

Candidate vision: a user registers, signs in from any device, manages private tasks with dates and priority, sees overdue work and a Done column, edits or deletes tasks, changes their profile, and signs out. The UI additionally offers rich details, theme and JSON export. Confirm which of these are commitments and correct any missing handoff or exception.

Candidate delivery exit: check SC-01–SC-07 on mobile, with two users, and across two devices; record each failed agreed condition with evidence; close when all agreed conditions pass or remaining in-scope deficiencies are explicitly accepted/deferred by the agreed decision maker. New capabilities require a separate scope decision. This remains unapproved.

Drift triggers: user decision on remaining UI scope or delivery-review exit. The untracked UI file should be rehashed if edited before later context work.
