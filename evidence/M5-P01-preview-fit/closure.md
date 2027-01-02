# M5-P01 planning closure — card, confirmation, and navigation

Source-code baseline: `703343e3e552ed944153b86adeb163430e388c3b`. This is a planning/visual-study result, not application, API, or MySQL verification. The source HTML remains unchanged. The earlier [measurements](README.md) and [raw Chromium output](valid-content-results.json) are the fit evidence.

## Card decision

Use the selected list-route visual study's 252 px card height, six priority fills, two-line title, three-line inert Delta-text excerpt, date and modified-time positions, and two-column grid at 390 px. Use **10 px badge text** with a 1 px badge gap, 2 px horizontal label/priority padding, and a nonshrinking 16 px selection checkbox. The 9 px baseline looked too small; direct 11 px variants reduced or collided with the checkbox at 176 px card width. The minimal 10 px adjustment preserves the selected hierarchy in [light](valid-390-light-10px-tight.png) and [dark](valid-390-dark-10px-tight.png), compared with [9 px light](valid-390-light.png) and [9 px dark](valid-390-dark.png). The current visual study applies the 10 px adjustment; the historical preview measured in this record is [archived](m5-list-route-pre-correction.html).

User review identified two preview-only departures from the source: the mobile Task overview toggle was omitted, and the checked-card CSS added a 2 px outline. The [revised list study](../../card-preview/m5-list-route-preview.html) restores the source's 36 px mobile collapse/expand control and its accessible label/state, and removes the persistent outline from selected task cards. Selection remains visible through checkboxes and the contextual count/actions. The five quick-filter cards keep their source-style thin borders. Chromium [expanded light](overview-expanded-390-light.png), [expanded dark](overview-expanded-390-dark.png), [expanded/selected light](selected-no-outline-390-light.png), [expanded/selected dark](selected-no-outline-390-dark.png), [collapsed light](overview-collapsed-390-light.png), and [collapsed dark](overview-collapsed-390-dark.png) show the correction at 390 px. Automated checks found no page overflow, confirmed all six checkboxes selected, 10 px badges beside a 16 px checkbox, and no task-card border or outline in light/dark. The toggle is visible at 320/390/700 px and hidden at 701/1280 px, matching the source breakpoint; no page overflow occurred at these widths. The toggle sits within the original Task overview gap: at 390 px the filter cards still begin at y=205.34 and the card grid at y=488.34, exactly where the pre-correction study placed them, with no overlap. P02 must preserve the source toggle behavior in the live shell.

The earlier `valid-*` captures deliberately replace sample titles, details, and dates with boundary fixtures and check every card. They are stress evidence, not the selected list appearance. The corrected `overview-expanded-*` captures above use the original sample tasks and are the list visual comparison for ticket generation.

Contract-valid preview records cover all priorities, To Do/Done/Overdue, today/null dates, a 255-code-point title, and 30,000-code-point validated Delta. Chromium measured 320/390/700/1280 px in both themes with zero page/action overflow and no badge/date/title/excerpt/footer region collision. At 320 px the grid becomes one column. Computed card foreground contrast was at least 8.11:1; priority badge text at least 10.30:1; Overdue 6.92:1 light and 7.45:1 dark; New 7.06:1 light and 7.66:1 dark. These figures do not prove live Quill extraction or all interactive focus states. P02 and P04 must capture those against the real app and API with comparable records. Empty and filtered-empty states, invalid timestamp fallback, and relative-time refresh likewise belong to P02's live UI evidence.

## Shared confirmation appearance

The [standalone modal study](../../card-preview/m5-confirmation-preview.html) overlays the selected task-route study without modifying it. Use one centered surface in the existing light/dark surface, border, radius, ink-blue focus/action, and danger token vocabulary; a dark scrim separates it from the page. On mobile it has 14 px viewport margins and buttons remain visible. The heading, body, and actions are:

| Variant | Heading | Body | Secondary / primary action |
| --- | --- | --- | --- |
| Selected or detail deletion | `Delete tasks` | `Yakin untuk menghapus X Tasks?` where X is the count captured when opened (one on detail) | `Cancel` / `Delete` (danger outline) |
| Dirty form departure | `Unsaved changes` | `Data yang belum disimpan akan hilang jika kembali. Yakin ingin kembali?` | `Tetap di sini` / `Keluar tanpa menyimpan` (ink-blue) |

Chromium [Delete light](modal-delete-390-light.png), [Delete dark](modal-delete-390-dark.png), [dirty light](modal-dirty-390-light.png), and [dirty dark](modal-dirty-390-dark.png) captures at 390 × 844 had zero page overflow, a 362 px modal width, and both buttons inside the panel. The study does not implement focus, mutation, or error behavior. P03B owns modal semantics; P03C consumes its deletion variant and must show pending/error feedback without claiming deletion on failure. On open, focus enters the modal; Tab stays inside. Escape and secondary action dismiss and return focus to the invoking control when it still exists. Backdrop click does not confirm. Pending confirmation disables repeat submission and dismissal until the result; deletion failure keeps the modal open with an error and enabled retry/cancel.

For a Done task on `/:id`, use the visible action label **`Move to To Do`**. It uses the existing single-task reversal, with no confirmation modal. `Done` is shown only for To Do. The label is separate from the list's selection-only checkbox and bulk Done action.

## Route and history acceptance contract

| Transition | Required observable result |
| --- | --- |
| Direct URL load or refresh on `/`, `/new`, `/:id`, `/:id/edit` | Correct page opens after session check; `/new` wins over ID matching. Missing, invalid, or foreign ID shows the same unavailable state, with no task fields or delete confirmation. |
| Card → detail → edit; browser Back/Forward on clean pages | URL, heading, route content, and focus follow the history entry. Returning to the list restores its prior view/search/filter/sort/page and scroll position where feasible, then reloads current account-owned data. No stale task snapshot becomes authoritative. |
| New/edit Cancel or any in-app link/nav/Back/Forward away from a clean form | Leave immediately with no write. Cancel targets `/` from new and `/:id` from edit, including direct-load cases. Browser history navigation follows its requested entry. |
| Same departure from a dirty form | Show shared dirty confirmation before discarding changes. `Tetap di sini` or Escape preserves current URL, form values, editor Delta, focus and usable history. `Keluar tanpa menyimpan` follows the originally requested destination/direction exactly once, without saving or adding a duplicate history entry. Repeated Back/Forward cannot trap the user. A later navigation intent replaces the pending destination only after the first dialog is dismissed. |
| Successful create/edit | Navigate to the created/current detail after confirmed server success and replace the form history entry, so Back does not reopen a stale submitted form. Validation or server failure keeps route and values for correction. |
| Confirmed single deletion | Navigate to `/` after confirmed server result and replace the deleted detail entry. Cancel or failed deletion stays on the current page; no request precedes confirmation. |
| Browser reload/tab close while form is dirty | Use the browser's native unload warning where supported; the in-app modal is for navigation within the app/history. No promise to preserve unsaved form after an actual reload. |
| Session expires or user logs out | Clear protected task/form/selection state and show signed-out UI; do not ask to retain an inaccessible dirty form. After sign-in, resolve the current URL through normal account-owned loading. |

Dirty means the current title, priority, dates, or Quill Delta differs from the initial loaded/default draft; focus alone, formatting toolbar focus, and a save in flight are not dirty changes. Route activation and history handling must gate the navigation before protected data is discarded. Test Back and Forward from both `/new` and edit, stay/leave in both directions, direct load, refresh, duplicate history prevention, and full rich-content preservation on dismissal in Chromium. The implementation may choose SPA history handling or server fallback within the current stack as long as these outcomes hold.

## Source → owner → criterion → later evidence

| Source region and deliberate M5 difference | Owner | Acceptance and evidence handoff |
| --- | --- | --- |
| `.task-table`, `.preview-wrap`, status checkbox → compact selection cards | P02 list/card and discovery owners | 10 px badge fit and inert excerpt here; live API/Quill, empty/filled/filtered, focus, 320/390/700/1280 and both themes at P02/P04. |
| Source `#overviewToggle` beside Task overview and `#stats` quick filters → shared shell/discovery owner | P02 consumes the existing shell control | Mobile button expands/collapses the five filters with updated accessible name/state; desktop follows source visibility. The revised study and captures above establish the visual comparison; P02/P04 provide live Chromium behavior. |
| Source selection checkbox and focus treatment → M5 task card owner | P02 | Checked cards keep their priority fill without a permanent border or outline. Checkbox and contextual count show selection; visible keyboard focus stays on interactive controls. |
| `#modal`, `#form`, footer actions → dedicated routes and one confirmation surface | P03B route/form and modal owner | Route/history/dirty matrix above; live Chromium form and modal focus/validation at P03B/P04. |
| Source delete `confirm()` and Settings' separate destructive dialog → one task confirmation pattern | P03C task delete consumer; Settings remains M4 owner | Selected/detail cancel, pending, error, success, count and focus at P03C/P04; no Settings redesign. |

P01 is **closed for ticket-source planning**. The standalone measurements justify the selected visual adjustment and make the runtime proof obligations explicit. They do not establish M5 implementation completion.
