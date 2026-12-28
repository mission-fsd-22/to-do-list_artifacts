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
| Data persists in browser localStorage; JSON export exists | observed UI | UI lines 37 and 44. Whether local-only persistence is the intended delivery boundary remains to-confirm. |
| Separate Done column | conflicted | Requirements Slides 3–4 name a Done column; UI line 37 uses a Completed filter, not a separate column. Reader-facing request describes the completed list without deciding its exact layout. |
| Delivery-review exit and exception authority | unknown | Neither source establishes who may accept/defer a deficiency or when review closes. |

## Trace map

IDs retained from v1 keep their meanings. New records start after the existing IDs.

| ID | Statement in request | State and source | Links |
| --- | --- | --- | --- |
| OUT-01 | Users record and organize tasks | documented; requirements and UI | DEL-01 |
| OUT-02 | Users recognize current and completed work | documented; requirements and UI | DEL-01 |
| OUT-03 | Users remove tasks | documented; requirements and UI | DEL-01 |
| OUT-04 | Users access their own personal task space | documented UI; lines 36–44, 55–63 | DEL-01 |
| DEL-01 | Mobile-responsive Daily task application | documented; requirements and UI | OUT-01, OUT-02, OUT-03, OUT-04 |
| REQ-01 | Profile name/job title and day/date display | documented; requirements and UI | DEL-01 |
| REQ-02 | Create task with priority and initial date | documented; requirements and UI | DEL-01 |
| REQ-03 | View work for a particular day | documented; requirements and UI | DEL-01 |
| REQ-04 | Checkbox, crossed-out title, completed list | documented; requirements and UI | DEL-01 |
| REQ-05 | Delete one task and Delete All | documented; requirements and UI | DEL-01 |
| REQ-06 | Register, sign in/out and isolate users' tasks | documented UI; lines 36–44, 55–63 | DEL-01 |
| REQ-07 | Start/due dates, title/details, edit, and validation | documented UI; lines 36, 40–44 | DEL-01 |
| REQ-08 | Today, Upcoming, Completed, Overdue, search, filters, sort | documented UI; line 37 | DEL-01 |
| REQ-09 | Profile settings, theme, JSON export | documented UI; line 44 | DEL-01 |
| SC-01 | Saved task appears with priority and date | documented; requirements and UI | OUT-01; REQ-02, REQ-07 |
| SC-02 | Work for a selected day is discoverable | documented; requirements and UI | OUT-02; REQ-03, REQ-08 |
| SC-03 | Completed task is crossed out and discoverable in completed view | documented; requirements and UI | OUT-02; REQ-04 |
| SC-04 | Single and mass deletion remove intended user's tasks | documented; requirements and UI | OUT-03; REQ-05, REQ-06 |
| SC-05 | Two users see their respective tasks | documented UI; lines 37, 40, 44, 55–63 | OUT-04; REQ-06 |
| SC-06 | Unfinished task past its due date is discoverable as Overdue | documented UI; line 37 | OUT-02; REQ-08 |

## Probing and coverage

| Heading | Assessment | Evidence and remaining gap |
| --- | --- | --- |
| Context | partial | The requested experience and expanded boundary are clear. Existing operating problem and persistence boundary are not established. |
| Stakeholders and Governance | partial | A personal account path and user ownership are evident. No project review/exception authority is established. |
| Visi Produk | to-confirm | Candidate end-to-end vision uses requirements plus authored UI; user has not confirmed that all major UI features are intended delivery scope. |
| Definisi Domain | satisfied for candidate | Account/Profile and Task are defined with their supported relationships and dates. |
| Business Workflows | partial | Main lifecycle, access, overdue, deletion, and navigation are documented. Done-column versus Completed-filter presentation conflicts. |
| Success and Acceptance | partial | Observable user scenarios are available; delivery-review closure is not agreed. |

Probe: Inspect the UI's registration, login, task-filter and delete handlers (lines 37, 44, 55–63). Finding: the prototype answers the earlier identity, date/overdue, and Delete All questions at behavior level. Proposal: use those as candidate project direction, subject to confirmation that they are intended delivery scope.

Probe: Compare the requirements' Done column with the UI's Completed filter (Slide 4 versus UI line 37). Finding: both expose completed work, but the presentation differs. Decision needed: require a distinct Done column or accept the Completed view.

Probe: Inspect persistence and export (UI lines 37, 44). Finding: data is browser-local and exportable as JSON. No evidence of shared or cross-device storage. Proposal: decide whether local-only use is the product boundary or merely the prototype's mechanism.

## Pending confirmations

1. **Vision and scope:** Is the UI's account flow, rich task details, search/filter/sort, theme and JSON export intended as delivery scope, or are some elements only prototype examples? This affects outcomes, deliverable and acceptance.
2. **Completed-work presentation:** Should delivery provide a distinct Done column as in the requirements, or is the UI's Completed filter sufficient? This resolves a source conflict.
3. **Data boundary:** Is storing data only in the current browser acceptable, or must a user's account and tasks be available across devices? This affects the product boundary and operational result.
4. **Delivery-review exit:** Which evidence closes review, and who can accept or defer an in-scope deficiency? How should new feature requests be handled? This is required for `ready` status.

## Review proposal

Candidate vision: a user registers, signs in, manages private tasks with dates and priority, sees overdue and completed work through task views, edits or deletes tasks, changes their profile, and signs out. The UI additionally offers rich details, theme and JSON export. Confirm which of these are commitments and correct any missing handoff or exception.

Candidate delivery exit: check SC-01–SC-06 on mobile and with two users; record each failed agreed condition with evidence; close when all agreed conditions pass or remaining in-scope deficiencies are explicitly accepted/deferred by the agreed decision maker. New capabilities require a separate scope decision. This remains unapproved.

Drift triggers: user decision on UI scope, Completed versus Done presentation, data persistence boundary, or delivery-review exit. The untracked UI file should be rehashed if edited before later context work.
