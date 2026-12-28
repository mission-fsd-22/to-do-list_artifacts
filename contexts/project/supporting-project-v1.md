# Supporting Project Context v1

Request: [project-v1.md](project-v1.md)

- Format: `create-project-context@v3`
- Readiness: `needs-review`
- Source code repository: `https://github.com/mission-fsd-22/to-do-list`
- Source code commit: `0a9e0bbfc7ec5658c2d7345b6533db9172d1a5d7`
- Source of request: `C:/Workspace/to-do-list/requirements/requirements.md`, Slides 3–5, tracked at the source commit.
- Additional inspected material: `C:/Workspace/to-do-list/requirements/UI/daily-workspace-quill-v12.html` (untracked working-tree example). It shows an account flow, task dates, filters, and My Tasks/Settings navigation. Its untracked and unreferenced status means those details are observations of an example, not approved project scope.

## Established decisions and claim states

| Claim | State | Source and effect |
| --- | --- | --- |
| Create a functional, mobile-responsive to-do application | documented | Requirements Slide 3; defines product and delivery. |
| Show name, job title, day, and date | documented | Requirements Slide 4; defines visible user context. |
| Create tasks with Low/Medium/High priority and Submit | documented | Requirements Slides 4–5; defines capture flow. |
| Show tasks for a particular day, with initial displayed day/date set at Submit | documented | Requirements Slides 3 and 5; defines date-related behavior, but the relationship between creation date and selected task day is unresolved. |
| Checkbox crosses out a completed task and lists it in Done | documented | Requirements Slides 3–5; defines completion result. |
| Delete one task and delete all created tasks | documented | Requirements Slides 3–5; both actions are explicitly named, though Slide 5 calls the mass action “delete.” |
| Mechanism to list overdue/late tasks | documented as optional | Requirements Slide 5 says “Plus fungsionalitas”; keep outside committed initial scope until chosen. |
| User identification, account and data ownership model | unknown | Requirements asks the application to “mengenali user” but does not specify sign-in, profiles, or multi-user separation. |
| Navigation hierarchy | unknown | Requirements names components, not sidebar/menu structure. The untracked UI example is not authority. |
| Delivery-review closure and exception authority | unknown | No review exit, accepting authority, or treatment of unmet conditions is stated. |

## Trace map

| ID | Statement in request | State and source | Links |
| --- | --- | --- | --- |
| OUT-01 | Users can record and organize tasks | documented; Slides 3–5 | DEL-01 |
| OUT-02 | Users can recognize current and completed work | documented; Slides 3–5 | DEL-01 |
| OUT-03 | Users can remove tasks | documented; Slides 3–5 | DEL-01 |
| DEL-01 | Mobile-responsive to-do application | documented; Slides 3–4 | OUT-01, OUT-02, OUT-03 |
| REQ-01 | Profile name/job title and day/date display | documented; Slide 4 | DEL-01 |
| REQ-02 | Write, choose priority, Submit; initial date at Submit | documented; Slides 4–5 | DEL-01 |
| REQ-03 | View work for a particular day | documented; Slide 3 | DEL-01 |
| REQ-04 | Checkbox, crossed-out text, Done list | documented; Slides 3–5 | DEL-01 |
| REQ-05 | Delete one task and Delete All | documented; Slides 3–5 | DEL-01 |
| SC-01 | Submitted task is visible with priority and initial date | documented behavior; Slides 4–5 | OUT-01; REQ-02 |
| SC-02 | Work for a particular day can be viewed | documented behavior; Slide 3 | OUT-02; REQ-03 |
| SC-03 | Completed task is crossed out and appears in Done | documented behavior; Slides 3–5 | OUT-02; REQ-04 |
| SC-04 | Single and mass deletion remove the intended tasks | documented behavior; Slides 3–5 | OUT-03; REQ-05 |

## Coverage and probing

| Heading | Assessment | Evidence, gap, and candidate |
| --- | --- | --- |
| Context | partial | Product goal and mobile use are clear. Current operating problem and exact boundary of “mengenali user” are not stated. |
| Stakeholders and Governance | partial | End user actions are clear. Account/data ownership and review authority need a decision only if they affect scope and acceptance. |
| Visi Produk | to-confirm | Candidate journey is in the request. Confirm actor, start-to-finish experience, exception behavior, and product boundary. |
| Definisi Domain | partial | Task, priority, status, profile, and initial displayed date are sourced. Meaning of selected day, due date, and user relationship remain unresolved. |
| Business Workflows | partial | Main task lifecycle is sourced. Date selection, user recognition, and deletion scope need clarification. Overdue remains optional. Navigation cannot be asserted from the requirements. |
| Success and Acceptance | partial | Functional outcomes can be observed. Review closure, exception treatment, and new-scope handling remain to be agreed. |

Probe: Compare the date statements in Slides 3 and 5. Finding: one asks for tasks due on a particular day, while the other sets the initial To Do date to the day of Submit. Candidate: distinguish a task's creation date from its intended work date, if users must choose a work day. This is an option, not an accepted requirement.

Probe: Compare Delete and Delete All across Slides 3–5. Finding: Slide 4 names both actions, while Slide 5 loosely calls the mass action “delete.” The draft preserves both explicit controls. Confirm whether Done tasks are included when deleting all.

Probe: Inspect the additional UI file. Finding: it demonstrates one possible identity, dates, overdue, and navigation model. Because it is untracked and not named by the user as a requirement, none of those extra behaviors were promoted to scope.

## Pending confirmations

1. **Vision and identity:** Does “mengenali user” mean displaying a profile for one user, or accounts/sign-in with each user's tasks kept separate? This changes actors, access, data ownership, and product boundary.
2. **Task day and overdue:** Is the date on Submit only a creation date, or can the user set a work/due date and view tasks by it? Is overdue part of the initial release? This changes the main transaction and acceptance.
3. **Deletion:** Does Delete All include both To Do and Done, and does it affect only the current user's tasks if there are accounts? This changes irreversible user-visible behavior.
4. **Delivery review:** Which evidence closes review, who can accept or defer an in-scope deficiency, and should additional features be handled as a later scope decision? This determines the v3 review exit.

## Review proposal

Candidate vision for confirmation: a mobile user sees their profile and current date, records a task with priority and an intended work day, reviews that day's To Do, marks completion into Done, and can delete one or all of their tasks. If overdue is selected, unfinished tasks past their work day appear in a separate late list. This proposal extends the source only where the date and identity model require a decision.

Candidate delivery exit: review the observable scenarios linked to SC-01–SC-04 on a mobile display; log any failure against the agreed condition and its evidence; close when those conditions pass or remaining in-scope exceptions are explicitly accepted or deferred by the agreed decision maker. Treat additional capabilities as a separate scope decision. This is not yet approved.

Drift triggers: a new authoritative requirement about account access, task-date meaning, overdue commitment, deletion scope, or delivery review may change this request and its trace map.
