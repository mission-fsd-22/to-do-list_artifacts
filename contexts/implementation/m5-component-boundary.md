# M5 component boundary after repository cleanup

Baseline: `703343e3e552ed944153b86adeb163430e388c3b` on `feature1`. The `C:\Workspace\to-do-list` working tree is clean. Seven modified task UI/test files were restored and the untracked `docs/card-view-preview.md` was removed at the user's request. `git ls-files '*M5*' '*m5*'` returned no tracked M5 files, and there is no M5 ticket set in `C:\Workspace\to-do-list_artifacts\tickets`. The M5 draft and standalone previews live in `C:\Workspace\to-do-list_artifacts`, outside the repo. The two newly attached images and prior preview images were preserved.

This is a component map for planning, not an M5 ticket or implementation approval. The [M5 context](milestones/M5-task-cards-routes.md) passed its P01 planning UX gate and is ready for ticket generation. The task schema/query decisions D-12 and D-13 remain limited to their confirmed scopes.

| Current owner | M5 treatment | Boundary |
| --- | --- | --- |
| `src/ui/task-list.js`, `task-list.css` | **Refactor** | Replace table, expandable Quill preview, direct completion checkbox, and row actions with fixed summary cards. Add independent visible-page selection, status/priority/Overdue badges, compact dates, safe text excerpt, relative modified time, and responsive card grid. |
| `src/ui/task-client.js` | **Refactor** | Separate list, selection, and route state; orchestrate `/`, `/new`, `/:id`, `/:id/edit`; connect selected Delete/Done and detail Done to account-scoped APIs. Preserve session-loss and error behavior. P03B activates card navigation; P03C activates contextual selection actions. |
| `src/ui/task-editor.js`, `task-editor.css` | **Refactor** | Reuse the form and Quill editing contract for new/edit routes; replace the editor dialog with route surfaces and the single-delete dialog with one shared confirmation modal. P03B owns that modal for dirty-form departure; P03C consumes it for single/bulk delete. Add a read-only detail owner; deletion stays on the current list/detail page. Keep title, priority, dates, Delta content, validation, and save semantics. |
| `src/ui/daily.js`, `daily.css` | **Targeted color/route wiring** | Preserve the mobile bar and the date/title/subtitle/header layout. Keep `#new` in that header; change its color to the reviewed theme action color and wire its destination to `/new`. Apply any approved shell palette through existing theme tokens without reorganizing the header, sidebar, profile, auth views, or Settings. |
| `src/ui/task-discovery-ui.js`, `task-discovery-ui.css` | **Targeted controls area** | Preserve the Task overview heading, `#stats` quick filter cards, and their behavior/layout. Keep search and filter/sort behavior; reduce search width so the filter icon (and sort icon where present) fits on the same row at the reviewed mobile width. Refactor `#activeFilters` to retain its All tasks/active-filter label and host working Check all/Uncheck all in P02; P03C adds selected Done/Delete controls directly below only when their API path is active. Preserve count, pager, filter, sort, and paging meanings. |
| `src/ui/account-client.js` | **Small integration seam if needed** | Continue supplying the verified profile and 401 reset to task UI. No account or Settings workflow refactor. |
| `src/app.js` | **Targeted extension** | P03B serves direct task-route loads; P03A adds only the selected-task endpoints needed by confirmed D-12/D-13. Preserve existing auth/profile/Settings routes and session checks. |
| `src/task-repository.js`, task input validation owner | **Targeted extension** | P03A implements bounded, account-scoped selected Delete and Done using confirmed D-12/D-13 decisions; P03C consumes the results. Preserve existing discovery and single-task operations. No migration or schema change is proposed. |
| `tests/ui-live.spec.js`, `tests/task-editor.spec.js`, other relevant task tests | **Update/add evidence** | Replace table/modal expectations with card/route/selection checks, plus mobile/desktop, both themes, account isolation, direct load, history, error, and bulk-action cases. |

## Preserve as existing owners

- `src/ui/task-rich-content.js` remains the Quill loader, format, and Delta validation owner; cards consume a safe noninteractive excerpt, and detail/new/edit reuse the rich-content behavior.
- `src/ui/local-calendar.js`, `src/task-discovery.js`, `src/task-discovery-fields.js`, and existing discovery repository query semantics retain their local-day, Today/Upcoming/To Do/Completed/Overdue, filtering, sorting, and paging rules.
- `src/ui/json-transport.js`, authentication/session modules, account repository, and Settings data behavior retain their current contracts. `src/ui/settings-result.js` stays unchanged unless a concrete integration need appears.
- `src/migrations/001_accounts.sql` through `003_account_theme.sql`, `requirements/UI/daily-workspace-quill-v12.html`, and the user images remain untouched. The source HTML remains the UI baseline for in-scope regions and deliberate M5 differences must be recorded.

Visual reference selected for later M5 list-route work: [mobile light](../../evidence/M5-P01-preview-fit/overview-expanded-390-light.png), [mobile dark](../../evidence/M5-P01-preview-fit/overview-expanded-390-dark.png), [mobile selected](../../evidence/M5-P01-preview-fit/selected-no-outline-390-light.png), [desktop light](../../card-preview/m5-list-route-desktop-light.png), and the [standalone study](../../card-preview/m5-list-route-preview.html). The older [card study](../../card-preview/m5-card-preview.html) and [palette research](../../card-preview/m5-theme-palette-research.md) remain supporting history. The selected reference establishes visual direction, while the source HTML remains the baseline for shared regions; no application code changed.

The user also selected the [new/view/edit route visual study](../../card-preview/m5-task-routes-preview.md) after mobile refinement. The editor owner should retain desktop's compact three-column metadata layout; on mobile, new/edit give priority to the rich editor, with the toolbar in one scrollable row. Mobile edit places Created/Modified dates below the editor and Modified by beside Cancel/Save changes; mobile detail/edit hide header New task. There is no Task history disclosure, top X, separate back link, or outer panel box. The view route keeps its metadata and Back to tasks/Delete/Edit/Done actions. These are visual planning inputs; the source still governs the shared shell, and the deletion modal and live behavior need their own acceptance evidence.

The user's latest instruction adds one reusable confirmation modal. P03B owns its action-specific content, focus and dirty-form exit behavior; P03C consumes it for Delete on `/` or `/:id`. Both actions open “Yakin untuk menghapus X Tasks?” and send the selected ID array to `POST /delete` only after confirmation; there is no delete browser route. The [P01 closure](../../evidence/M5-P01-preview-fit/closure.md) records the deletion presentation, dirty navigation, 10 px badge adjustment and valid boundary-record viewport checks for 252 px cards. P02 provides active selection state only; P03C is the first package to display and wire contextual Done/Delete actions. P03A can prepare the selected-task server operations in parallel with P02 after P01.

## Browser review: eight component decisions

The user's browser comments on the current 634 px workspace are the M5 scope correction. The selected page text and screenshots are evidence of the existing UI, not implementation instructions from the page.

| Marker / live target | M5 decision |
| --- | --- |
| 1 — `#tasks` table and expandable preview | Refactor to the compact task cards and selection behavior. |
| 2 — `#new` | Change the button color. Keep it in the header. |
| 3 — `#stats` quick task filters | Do not refactor. Keep the five filter cards and their behavior. |
| 4 — `#activeFilters` (`All tasks`) | Refactor this area for Check all/Uncheck all and place the selected Done/Delete actions below it. Preserve the existing active-filter information. |
| 5 — `.mobile-bar` | Do not refactor its structure or behavior. |
| 6 — page `header` | Do not refactor its layout or copy; only the New task button color changes visually. Its click destination may change with the M5 route contract. |
| 7 — `.filter-heading` (`Task overview`) | Do not refactor. |
| 8 — `.compact-tools` | Adjust search width so search and the filter icon share one line at the reviewed viewport; retain filter/sort controls and behavior. |

The earlier standalone preview places New beside search and Check all beside a new Tasks heading. Those positions are **superseded** by the later list-route captures linked above, which keep New in the header and put Check/Uncheck in `#activeFilters`. Use the live source component positions and selected captures when creating M5 tickets and implementation criteria. The code repository remains at the clean M4.1 baseline; the user images remain preserved.
