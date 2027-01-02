# M5 task-route visual study

Source-code repository: `https://github.com/mission-fsd-22/to-do-list`; inspected baseline commit: `703343e3e552ed944153b86adeb163430e388c3b`. This study changes only the artifact repository.

Standalone candidate for `/new`, `/:id`, and `/:id/edit`, captured in Chromium at 1280 × 900 desktop and 390 × 844 mobile. The [interactive study](m5-task-routes-preview.html) uses `?route=new`, `?route=view`, or `?route=edit`, with `&theme=light|dark` to show each state. The example task corresponds to “Prepare presentation” in the [selected M5 list-route preview](m5-list-route-preview.html). These files are visual studies, not implemented application routes or stored task data.

| Route | Desktop light | Desktop dark | Mobile light | Mobile dark |
| --- | --- | --- | --- | --- |
| `/new` | [preview](m5-route-new-desktop-light.png) | [preview](m5-route-new-desktop-dark.png) | [preview](m5-route-new-mobile-light.png) | [preview](m5-route-new-mobile-dark.png) |
| `/:id` | [preview](m5-route-view-desktop-light.png) | [preview](m5-route-view-desktop-dark.png) | [preview](m5-route-view-mobile-light.png) | [preview](m5-route-view-mobile-dark.png) |
| `/:id/edit` | [preview](m5-route-edit-desktop-light.png) | [preview](m5-route-edit-desktop-dark.png) | [preview](m5-route-edit-mobile-light.png) | [preview](m5-route-edit-mobile-dark.png) |

The source editor in `C:/Workspace/to-do-list/requirements/UI/daily-workspace-quill-v12.html` supplies the title, labels, date fields, rich-text toolbar, details, metadata, and footer patterns. The current M5 list-route preview supplies the shared shell, ink-blue action palette, and light/dark tokens. The planned route surfaces replace the source modal. The new/edit surfaces omit the source status selector under the M5 decision; new tasks begin To Do. The detail surface shows full read-only content, metadata, and separate Delete, Edit, and Done actions. The sample checklist is visible without changing a task.

The revised study has no outer panel box, top-right X, or separate “← My Tasks” link. New/edit use Cancel; detail uses Back to tasks. Desktop keeps Priority, Start date, Due date, Created date, Modified date, and Modified by in a three-column/two-row group. On mobile, Priority and the dates stay visible in two columns; new omits unsaved metadata, while edit shows Created date and Modified date below the editor, then Modified by on the same line as Cancel and Save changes. The mobile detail and edit routes hide the header New task button; desktop keeps it. The full detail view keeps the metadata fields visible. The mobile formatting toolbar scrolls horizontally in one row, and the editor gets at least 480 px or 62% of viewport height, whichever is larger. The editor retains its border so the editable region remains clear. Chromium captures were regenerated at 390 px; the edit study also has no horizontal overflow at 320 px.

The toolbar and form buttons in this study are visual controls. The study does not save, read, or delete tasks, and the `/:id` segment is represented by sample task `8`. Route navigation uses query parameters in this standalone file; direct-load/history and authenticated API behavior remain M5 implementation acceptance work. The captures were checked for horizontal overflow at both viewport widths; they are not live-application Playwright evidence.
