# Supporting Project Context v3

Request: [project-v3.md](project-v3.md)

- Format: `create-project-context@v3`
- Readiness: `needs-review`
- Source code repository: `https://github.com/mission-fsd-22/to-do-list`
- Source code commit: `0a9e0bbfc7ec5658c2d7345b6533db9172d1a5d7`
- Tracked requirement: `C:/Workspace/to-do-list/requirements/requirements.md`, Slides 3–5.
- User-supplied UI evidence: `C:/Workspace/to-do-list/requirements/UI/daily-workspace-quill-v12.html`, untracked in the code working tree; SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.
- Revision reason: the user replaced the earlier cross-device account-storage interpretation with a fully local product boundary: HTML, CSS, and browser JavaScript use JSON files in an already shared local folder. This materially changes data access and acceptance. The v1 and v2 pairs are preserved in [history.md](history.md). A later clarification established that different accounts may be edited concurrently.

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
| Data persists in browser localStorage; JSON export exists | observed UI | UI lines 37 and 44. This describes the current prototype, not the shared-folder JSON target. |
| Full-local HTML/CSS/JavaScript and shared-folder JSON storage | user-intent | User correction after the database comparison and clarification responses: no Supabase or similar service; a local shared folder already exists and can be reached from multiple devices. JavaScript is allowed. |
| Cross-device meaning | user-intent | The earlier user annotation 3 is superseded by the correction: another device accesses the same already shared local folder, not an independent cloud account store. |
| Concurrent use is per account | user-intent | User annotation 1 on the prior response corrects the interpretation: one person edits their own account at a time, while multiple users can use the app and edit their respective accounts concurrently. This supersedes the global one-editor interpretation. |
| Responsive sizing | user-intent | User clarification: UI should adapt to the screen size in use. This does not establish a specific supported mobile browser for file access. |
| Done means task status, not a separate column | user-intent | User's latest question clarifies the earlier “pake done aja” answer: Done is the task status. The existing UI's Completed filter can display these tasks; the requirements' “kolom DONE” was not a demand for a separate physical column. |
| Per-user directory named by unique ID | user-intent | User annotation 2 on the latest response describes organizing all user data under a directory named by each user's unique ID. This separates data layout but does not by itself restrict direct file access. |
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
| DEL-01 | Responsive Daily task application with JSON data in an existing shared local folder | documented requirements and UI plus user's local-storage correction | OUT-01, OUT-02, OUT-03, OUT-04 |
| REQ-01 | Profile name/job title and day/date display | documented; requirements and UI | DEL-01 |
| REQ-02 | Create task with priority and initial date | documented; requirements and UI | DEL-01 |
| REQ-03 | View work for a particular day | documented; requirements and UI | DEL-01 |
| REQ-04 | Checkbox sets task status Done and crosses out its title; completed tasks remain discoverable | documented requirements plus user's latest clarification | DEL-01 |
| REQ-05 | Delete one task and Delete All | documented; requirements and UI | DEL-01 |
| REQ-06 | Register, sign in/out and isolate users' tasks | documented UI; lines 36–44, 55–63 | DEL-01 |
| REQ-07 | Start/due dates, title/details, edit, and validation | documented UI; lines 36, 40–44 | DEL-01 |
| REQ-08 | Today, Upcoming, Completed view of Done tasks, Overdue, search, filters, sort | documented UI plus user's latest clarification | DEL-01 |
| REQ-09 | Profile settings and theme | documented UI; line 44 | DEL-01 |
| REQ-10 | Access the same account, profile, and tasks from another device | superseded by user's local-storage correction; replaced by REQ-11 | Retired; prior v2 link DEL-01 |
| REQ-11 | Store user and task data as JSON in a per-user-ID directory within an existing shared local folder; preserve separate users' simultaneous edits | user-intent; correction and latest annotation 2 | DEL-01 |
| SC-01 | Saved task appears with priority and date | documented; requirements and UI | OUT-01; REQ-02, REQ-07 |
| SC-02 | Work for a selected day is discoverable | documented; requirements and UI | OUT-02; REQ-03, REQ-08 |
| SC-03 | Completed task has Done status, crossed-out title, and appears in completed view | documented requirements plus user's latest clarification | OUT-02; REQ-04 |
| SC-04 | Single and mass deletion remove intended user's tasks | documented; requirements and UI | OUT-03; REQ-05, REQ-06 |
| SC-05 | Two users see and can edit their respective tasks concurrently without losing either user's changes | documented UI plus user annotation 1 | OUT-04; REQ-06, REQ-11 |
| SC-06 | Unfinished task past its due date is discoverable as Overdue | documented UI; line 37 | OUT-02; REQ-08 |
| SC-07 | Same user's profile and tasks are available after sign-in from another device | superseded by user's local-storage correction; replaced by SC-08 | Retired; prior v2 link OUT-04, REQ-10 |
| SC-08 | A second device opening the same shared folder reads the saved users and tasks from per-user-ID directories | user-intent; correction and latest annotation 2 | OUT-04; REQ-11 |

## Probing and coverage

| Heading | Assessment | Evidence and remaining gap |
| --- | --- | --- |
| Context | partial | Full-local shared-folder boundary and responsive sizing are explicit. The existing operating problem and whether separate JSON export remains in scope are not established. |
| Stakeholders and Governance | partial | A personal account path and user ownership are evident. No project review/exception authority is established. |
| Visi Produk | to-confirm | Shared-folder access and Done presentation are confirmed. User has not confirmed whether all other UI features are intended delivery scope. |
| Definisi Domain | satisfied for candidate | Account/Profile and Task are defined with their supported relationships, unique user ID, and dates. |
| Business Workflows | partial | Main lifecycle, local data access, overdue, deletion, and navigation are described. The UI already has Done task status and a Completed filter, but still uses localStorage rather than per-user JSON in the shared folder. Browser access to the folder remains an implementation feasibility dependency. |
| Success and Acceptance | partial | Observable user scenarios are available; delivery-review closure is not agreed. |

Probe: Inspect the UI's registration, login, task-filter and delete handlers (lines 37, 44, 55–63). Finding: the prototype answers the earlier identity, date/overdue, and Delete All questions at behavior level. Proposal: use those as candidate project direction, subject to confirmation that they are intended delivery scope.

Probe: Compare the requirements' Done column with the UI's Completed filter (Slide 4 versus UI line 37). Finding: both expose completed work. The user's latest clarification resolves “Done” as the task status, not a separate layout column. The UI's Completed filter can serve as the view of Done tasks.

Probe: Inspect persistence and export (UI lines 37, 44). Finding: data is browser-local and exportable as JSON; export excludes password hashes and salts and has no companion import. User's later correction settles the target as JSON data in an already shared local folder; the current UI mechanism does not provide that result.

Probe: Check browser file-access feasibility. [MDN File System API](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API) states that JavaScript can access a user-accessible network file system after user permission. [MDN `showDirectoryPicker`](https://developer.mozilla.org/en-US/docs/Web/API/Window/showDirectoryPicker) marks directory selection as limited availability and requiring user interaction and a secure context. This supports a possible browser path but does not establish that every device/browser in the project can use it. The user requires responsive layout, not a named mobile browser.

Probe: Reconcile the concurrent-edit clarification. The earlier answer about one editor referred to each person's own account, not the application or shared folder globally. Different users must be able to edit their own tasks at the same time without overwriting one another. The JSON file layout and write coordination are implementation decisions, not established project requirements.

Probe: Clarify folder write permission. [MDN `requestPermission`](https://developer.mozilla.org/en-US/docs/Web/API/FileSystemHandle/requestPermission) describes browser-granted read/write access to a selected file handle. [Chrome File System Access guide](https://developer.chrome.com/docs/capabilities/web-apis/file-system-access/) describes a folder/file picker and notes that browser permissions may need to be requested again. This is distinct from operating-system permission on the existing shared folder; the user does not need to approve every individual task save once the relevant permission is granted.

Probe: Interpret the proposed per-user-ID directories. They reduce accidental mixing and contention among users' task files, but anyone with operating-system access to the shared folder may still inspect those files unless separate file-system controls apply. This is a boundary question, not evidence that the folder layout alone secures personal data.

## Pending confirmations

1. **Vision and scope:** Is the UI's rich task detail, search/filter/sort, theme, and separate JSON export intended as delivery scope, or are some elements only prototype examples? JSON export has been explained but not explicitly confirmed. This affects outcomes, deliverable and acceptance.
2. **Folder access in supported browsers:** Which browsers/devices must actually read and write the shared folder? Responsive layout alone does not settle file-access support. Confirm this before treating the shared-folder workflow as deliverable on those devices.
3. **Local account boundary:** Per-user-ID directories are established. Can anyone with access to the shared folder read another user's JSON directly, or must file-system access also restrict that? This changes the meaning of personal accounts and privacy.
4. **Delivery-review exit:** Which evidence closes review, and who can accept or defer an in-scope deficiency? How should new feature requests be handled? This is required for `ready` status.

## Review proposal

Candidate vision: a user opens Daily with access to the shared local data folder, registers or signs in, manages their tasks with dates and priority, sees overdue work and Done task status through a completed view, edits or deletes tasks, changes their profile, and signs out. Each user's JSON data lives in a directory named by their unique ID. Another device with access to the same folder can open the saved data. Different users can work on their own accounts at the same time; each account has one editor at a time. The UI additionally offers rich details, theme and JSON export. Confirm which of these are commitments and correct any missing handoff or exception.

Candidate delivery exit: check the current SC-01–SC-06 and SC-08 across several screen sizes, with two users editing their respective accounts concurrently, and with two devices opening the same shared folder; record each failed agreed condition with evidence; close when all agreed conditions pass or remaining in-scope deficiencies are explicitly accepted/deferred by the agreed decision maker. New capabilities require a separate scope decision. This remains unapproved.

Drift triggers: user decision on remaining UI scope, target browsers/devices, local access protection, or delivery-review exit. The untracked UI file should be rehashed if edited before later context work.
