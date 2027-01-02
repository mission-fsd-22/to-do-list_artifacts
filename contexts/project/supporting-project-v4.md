# Supporting Project Context v4

Request: [project-v4.md](project-v4.md)

- Format: `create-project-context@v3`
- Readiness: `ready`
- Source code repository: `https://github.com/mission-fsd-22/to-do-list`
- Source code commit for this reconciliation: `a34e7e7a59df67e35455b68841aa63aeed050aba`. The product-request decision baseline remains `0a9e0bbfc7ec5658c2d7345b6533db9172d1a5d7`.
- Tracked requirement: `C:/Workspace/to-do-list/requirements/requirements.md`, Slides 3–5.
- User-supplied UI evidence: `C:/Workspace/to-do-list/requirements/UI/daily-workspace-quill-v12.html`, untracked in the code working tree; SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.
- Revision reason: the user moved the storage mechanism decision from Project Context to Stack Context. The project request now commits to persistent account, profile, and task data and cross-device retrieval as an outcome, while JSON files, shared folders, directory layout, and browser file APIs become inputs for stack probing. This materially changes the committed deliverable and acceptance boundary. The v1–v3 pairs are preserved in [history.md](history.md).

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
| Data persists in browser localStorage; JSON export exists | observed UI | UI lines 37 and 44. This describes the current prototype, not an accepted final storage mechanism. |
| HTML/CSS/JavaScript without external database service | user-intent | User correction after the database comparison: no Supabase or similar service; JavaScript browser is allowed. This remains a project constraint. |
| Persistent user data | user-intent | User's latest instruction: record that the project needs to store user data; Stack Context will probe the mechanism. Account, profile, and task data must be retrievable across sessions. |
| Cross-device access | user-intent | Earlier user clarification requires saved data to be available from another device. The mechanism for meeting this outcome is deferred to Stack Context. |
| Shared local folder and JSON files | historical user proposal, deferred | Earlier user corrections described a shared local folder and JSON storage. The latest instruction removes a chosen mechanism from the project request and reserves this option for Stack Context probing. |
| Concurrent use is per account | user-intent | User annotation 1 on the prior response corrects the interpretation: one person edits their own account at a time, while multiple users can use the app and edit their respective accounts concurrently. This supersedes the global one-editor interpretation. |
| Responsive sizing | user-intent | User clarification: UI should adapt to the screen size in use. This does not establish a specific supported mobile browser for file access. |
| Done means task status, not a separate column | user-intent | User's latest question clarifies the earlier “pake done aja” answer: Done is the task status. The existing UI's Completed filter can display these tasks; the requirements' “kolom DONE” was not a demand for a separate physical column. |
| Per-user directory named by unique ID | historical user proposal, deferred | User annotation 2 on the earlier response proposed this layout. The latest instruction moves storage design to Stack Context; retain it as a candidate, not a project-level commitment. |
| JSON export behavior | observed UI | UI line 44 downloads `daily-workspace.json` containing the active user's profile and tasks, excluding password hash and salt. No import or cross-device retrieval is implemented by this control. The user later confirmed that download is not required for delivery. |
| Rich task details, search/filter/sort, and light/dark theme are required | user-intent | User annotation 1 on the latest review answer confirms these authored-UI capabilities as delivery scope. |
| JSON download is not required | user-intent | User annotation 2 on the latest review answer excludes export from mandatory acceptance; the prototype may still contain it. |
| Account separation is in-app | user-intent | User annotation 3 on the latest review answer confirms that each user needs to see only their tasks inside the application; protection of stored files from people with direct storage access is not a project requirement. |
| Vision and delivery-review exit confirmed | user-intent | User's latest reply “sudah sesuai dan setuju” confirms the presented end-to-end vision and the proposed closure basis. The project requester is the decision maker for accepting or deferring evidenced in-scope deficiencies; new features require a separate scope decision. |

## Trace map

IDs retained from v1 keep their meanings. New records start after the existing IDs.

| ID | Statement in request | State and source | Links |
| --- | --- | --- | --- |
| OUT-01 | Users record and organize tasks | documented; requirements and UI | DEL-01 |
| OUT-02 | Users recognize current and completed work | documented; requirements and UI | DEL-01 |
| OUT-03 | Users remove tasks | documented; requirements and UI | DEL-01 |
| OUT-04 | Users access their own personal task space | documented UI; lines 36–44, 55–63 | DEL-01 |
| DEL-01 | Responsive Daily task application with persistent user, profile, and task data | documented requirements and UI plus user's latest instruction | OUT-01, OUT-02, OUT-03, OUT-04 |
| REQ-01 | Profile name/job title and day/date display | documented; requirements and UI | DEL-01 |
| REQ-02 | Create task with priority and initial date | documented; requirements and UI | DEL-01 |
| REQ-03 | View work for a particular day | documented; requirements and UI | DEL-01 |
| REQ-04 | Checkbox sets task status Done and crosses out its title; completed tasks remain discoverable | documented requirements plus user's latest clarification | DEL-01 |
| REQ-05 | Delete one task and Delete All | documented; requirements and UI | DEL-01 |
| REQ-06 | Register, sign in/out and isolate users' tasks | documented UI; lines 36–44, 55–63 | DEL-01 |
| REQ-07 | Start/due dates, title/rich details/checklist, edit, and validation | documented UI; lines 36, 40–44; user annotation 1 confirms rich details | DEL-01 |
| REQ-08 | Today, Upcoming, Completed view of Done tasks, Overdue, search, filters, sort | documented UI; user annotation 1 confirms search/filter/sort | DEL-01 |
| REQ-09 | Profile settings and light/dark theme | documented UI; line 44; user annotation 1 confirms theme | DEL-01 |
| REQ-10 | Access the same account, profile, and tasks from another device | retired in v3 when a storage option was promoted; storage-independent outcome now represented by REQ-12 | Retired; prior v2 link DEL-01 |
| REQ-11 | Store user and task data as JSON in a per-user-ID directory within an existing shared local folder; preserve separate users' simultaneous edits | superseded by latest instruction; persistence and concurrent-user outcome continue in REQ-12 | Retired; prior v3 link DEL-01 |
| REQ-12 | Persist account, profile, and task data for retrieval across sessions and devices while preserving different users' changes | user-intent; latest instruction and earlier cross-device/concurrency clarifications | DEL-01 |
| SC-01 | Saved task appears with priority and date | documented; requirements and UI | OUT-01; REQ-02, REQ-07 |
| SC-02 | Work for a selected day is discoverable | documented; requirements and UI | OUT-02; REQ-03, REQ-08 |
| SC-03 | Completed task has Done status, crossed-out title, and appears in completed view | documented requirements plus user's latest clarification | OUT-02; REQ-04 |
| SC-04 | Single and mass deletion remove intended user's tasks | documented; requirements and UI | OUT-03; REQ-05, REQ-06 |
| SC-05 | Two users see and can edit their respective tasks concurrently without losing either user's changes | documented UI plus user annotation 1 | OUT-04; REQ-06, REQ-12 |
| SC-06 | Unfinished task past its due date is discoverable as Overdue | documented UI; line 37 | OUT-02; REQ-08 |
| SC-07 | Same user's profile and tasks are available after sign-in from another device | retired in v3 when a storage option was promoted; storage-independent check now represented by SC-09 | Retired; prior v2 link OUT-04, REQ-10 |
| SC-08 | A second device opening the same shared folder reads the saved users and tasks from per-user-ID directories | superseded by latest instruction; storage-independent outcome continues in SC-09 | Retired; prior v3 link OUT-04, REQ-11 |
| SC-09 | User signs in again, including from another device, and retrieves previously saved profile and tasks | user-intent; latest instruction and earlier cross-device clarification | OUT-04; REQ-12 |
| SC-10 | Formatted task details and checklist remain available after save and reopen | user-intent; user annotation 1 | OUT-01; REQ-07 |
| SC-11 | Search, filters, and sorting organize the user's task list as selected | user-intent; user annotation 1 | OUT-02; REQ-08 |
| SC-12 | Theme selection changes the workspace between light and dark presentation | user-intent; user annotation 1 | OUT-02; REQ-09 |

## Probing and coverage

| Heading | Assessment | Evidence and remaining gap |
| --- | --- | --- |
| Context | satisfied | Requested operational change, required persistent user data, no external database service, and responsive sizing are clear. Storage mechanism is deliberately assigned to Stack Context. No current-system baseline is claimed. |
| Stakeholders and Governance | satisfied | User ownership, in-app account separation, and requester authority for delivery-review exceptions are established. |
| Visi Produk | satisfied | The user confirmed the complete candidate journey and scope in the latest reply. |
| Definisi Domain | satisfied | Account/Profile and Task are defined with supported relationships, unique user ID, and dates. |
| Business Workflows | satisfied | Main lifecycle, persistent account result, rich task details, search/filter/sort, theme, overdue, deletion, and navigation are described. Storage feasibility belongs to Stack Context. |
| Success and Acceptance | satisfied | Observable scenarios cover the accepted scope. The user confirmed the evidence-based closure rule, requester exception decision, and separate treatment of new features. |

Probe: Inspect the UI's registration, login, task-filter and delete handlers (lines 37, 44, 55–63). Finding: the prototype answers the earlier identity, date/overdue, and Delete All questions at behavior level. The user subsequently confirmed the complete project vision and required UI scope.

Probe: Compare the requirements' Done column with the UI's Completed filter (Slide 4 versus UI line 37). Finding: both expose completed work. The user's latest clarification resolves “Done” as the task status, not a separate layout column. The UI's Completed filter can serve as the view of Done tasks.

Probe: Inspect persistence and export (UI lines 37, 44). Finding: data is browser-local and exportable as JSON; export excludes password hashes and salts and has no companion import. The latest user instruction establishes persistence as the project need while deferring the mechanism to Stack Context. The current UI's localStorage does not by itself meet the earlier cross-device outcome.

Probe for Stack Context: [MDN File System API](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API) describes user-permission-based access to local or network files. [MDN `showDirectoryPicker`](https://developer.mozilla.org/en-US/docs/Web/API/Window/showDirectoryPicker) marks directory selection as limited availability. This research informs storage feasibility, not a project decision to use that API.

Probe: Reconcile the concurrent-edit clarification. The earlier answer about one editor referred to each person's own account, not the application globally. Different users must be able to edit their own tasks at the same time without overwriting one another. Data layout and write coordination are Stack/Implementation Context questions.

Probe for Stack Context: [MDN `requestPermission`](https://developer.mozilla.org/en-US/docs/Web/API/FileSystemHandle/requestPermission) describes browser-granted read/write access to a selected file handle. [Chrome File System Access guide](https://developer.chrome.com/docs/capabilities/web-apis/file-system-access/) describes a folder/file picker and notes that browser permissions may need to be requested again. This matters only if a file-access mechanism is selected.

Probe for Stack Context: The earlier per-user-ID directory proposal could reduce accidental mixing and contention, but folder access and account confidentiality require separate assessment if this storage option is selected.

## Pending confirmations

No project-level confirmation remains. Storage-mechanism feasibility and implementation choices belong to Stack Context.

## Confirmed review basis

Confirmed vision: a user opens Daily, registers or signs in, manages personal tasks with rich details, checklist, dates and priority, finds tasks with search/filter/sort, sees overdue work and Done task status through a completed view, edits or deletes tasks, changes their profile and theme, and signs out. Their profile and tasks remain available after the session ends and when they access the application from another device. Different users can work on their own accounts at the same time; each account has one editor at a time. Account separation applies in the app. JSON download is not required. Source: user's latest reply confirming the presented vision.

Confirmed delivery exit: check the current SC-01–SC-06 and SC-09–SC-12 across several screen sizes, with two users editing their respective accounts concurrently, and with a returning user accessing saved data from another device. Record each failed agreed condition with evidence. Close when all agreed conditions pass or remaining in-scope deficiencies are explicitly accepted or deferred by the project requester. New capabilities require a separate scope decision. Source: user's latest reply agreeing to the presented review rule.

## Handoff to Stack Context

M7 reconciliation (2027-01-01): [M7 closeout](../../checkpoints/DAILY-M7/close-001.md) and [M7-03 CK PASS](../../feedback/DAILY-M7-03-ck-001.md) bind the integrated acceptance gate to code commit `a34e7e7a59df67e35455b68841aa63aeed050aba`. The gate covers two accounts, responsive UI, task/discovery/Settings flows, UUID routes, failure behavior, MySQL recovery, and a real second device on HTTP LAN; the [final ledger](../../evidence/DAILY-M7-03-go-001/ledger.md) maps source UI to owners and evidence. The requester reports that the local `daily` database has since been rebuilt with UUID; this is a user report, not an independent database inspection in this reconciliation. [Quill disposition](../../checkpoints/DAILY-M7/quill-advisory-001.md) closes the advisory for the used Daily path while leaving the upstream package finding visible. [Node host upgrade](../../checkpoints/DAILY-M7/node-24-upgrade-complete-001.md) verifies v24.24.0. These results satisfy the existing product acceptance basis without adding a feature, changing the request's actors or scope, or renumbering OUT/DEL/REQ/SC IDs. Project v4 remains `ready` and M7 is `achieved`.

M3.1 reconciliation: [the achieved closeout](../../checkpoints/DAILY-M3-1/close-001.md) confirms shared owners for the device-local calendar used by discovery/editor and the server discovery field descriptor on the integrated commit above. It changes no user-facing capability, account/data outcome, acceptance condition, schema, or query semantics. Project v4 and its OUT/DEL/REQ/SC trace remain current. M4 Settings and M5 delivery retain their product scope; Implementation Context owns preservation of these code owners where consumed. D-08 theme persistence and D-04 trusted cross-device access remain downstream decisions.

M2.1 reconciliation: [the achieved closeout](../../checkpoints/DAILY-M2-1/close-001.md) confirms a maintenance change to four shared code owners at code commit `7e511fc6b3c062bcab434b1cd126508446bb634d`. It adds no user-facing capability, product rule, storage requirement, or acceptance condition. The confirmed Project v4 request and its OUT/DEL/REQ/SC trace therefore remain current; M3 discovery, M4 Settings, and M5 cross-device acceptance retain their existing product scope. Implementation Context owns the downstream code-seam handoff.

Probe storage mechanisms that preserve accounts, profiles, and tasks across sessions and devices without an external database service. Treat the user's earlier JSON files, shared local folder, and per-user-ID directories as candidates, not predetermined design. Assess browser/device access, simultaneous edits by different users, account confidentiality, and migration from the UI's current localStorage behavior. Do not infer that JSON export alone supplies persistence.

Drift triggers: a later correction to the confirmed vision or delivery-review exit. The untracked UI file should be rehashed if edited before later context work.
