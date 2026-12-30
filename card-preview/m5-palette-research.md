# M5 card palette research — superseded candidate

The user clarified that the cards' green, yellow, and red colors should stay. The candidate card-color replacements below were not adopted. The current [shell theme research](m5-theme-palette-research.md) changes the surrounding Daily theme instead.

This note evaluates color for the M5 cards and nearby buttons. It does not change the application or the source prototype. The existing Daily theme supplies the neutral shell and green accent; the proposed card colors are deliberately quieter than the current preview's saturated green/yellow/pink fills.

## Evidence and constraints

- The source prototype and `src/ui/daily.css` already define light/dark `bg`, `side`, `surface`, `line`, `text`, `muted`, and `accent`. The app also defines `accent-contrast` and `danger`. Keep those roles as the foundation, rather than introducing separate button palettes for every card priority.
- [Material Design 3 color roles](https://m3.material.io/styles/color/the-color-system/) pair a surface with its content color and separate action color from neutral surfaces. Its [button guidance](https://m3.material.io/components/buttons) offers filled, outlined, and text treatments for action hierarchy.
- [WCAG 2.2](https://www.w3.org/TR/wcag/) requires 4.5:1 contrast for normal text, 3:1 for relevant non-text UI boundaries/states, and another cue besides color for meaning. [GOV.UK's tag guidance](https://design-system.service.gov.uk/components/tag/) recommends a small set of status tags with readable dark text on light fills. [GOV.UK's button guidance](https://design-system.service.gov.uk/components/button/) reserves warning treatment for serious destructive actions and does not rely on red alone to communicate the action.
- M5's `Overdue`, `To Do`/`Done`, and priority text remain explicit. Priority selects the card surface color, not the status. `Overdue` is the only colored informational badge. A selection checkbox is an action control; its focus, checked state, and target size need separate inspection. [WCAG 2.2 target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) sets a 24×24 CSS pixel minimum subject to exceptions; the current preview shows a bare 16×16 checkbox.

## Proposed token roles

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| Page / surface / main text | Existing `#f6f5f0` / `#fcfbf8` / `#30332e` | Existing `#262824` / `#30332e` / `#e8e8df` | Shell, secondary buttons, default text |
| Primary button fill / label | Existing `#496b59` / white | Existing `#71977e` / `#17231a` | New, Save, primary confirmation |
| Secondary button | Existing `surface` / `text` | Existing `surface` / `text` | Edit, Cancel, filters; use a visible outline and focus ring |
| Destructive button fill / label | Existing danger `#b34d4d` / white | Existing danger `#ef9999` / `#17231a` | Confirm Delete only, with an explicit Delete label |
| Overdue badge fill / label | Existing danger `#b34d4d` / white | Existing danger `#ef9999` / `#17231a` | Derived overdue tasks only |
| Low card / text | Candidate `#dfe8da` / existing `#30332e` | Candidate `#35473b` / existing `#e8e8df` | Sage tint |
| Medium card / text | Candidate `#f1e4c9` / existing `#30332e` | Candidate `#48402f` / existing `#e8e8df` | Warm sand tint |
| High card / text | Candidate `#f1dcd7` / existing `#30332e` | Candidate `#493633` / existing `#e8e8df` | Muted clay tint |

The three card hues stay in the same warm, subdued family as the source shell. On a card, use one text color per theme. Keep `To Do`/`Done` and priority tags neutral, with text and a border or subtle neutral fill; avoid giving each tag another semantic color. The priority label remains necessary because color alone cannot communicate priority. Keep the current green accent for selected/focused controls, not for the Low priority card's action semantics.

## Contrast checks and preview findings

Ratios below use the WCAG relative-luminance formula on opaque sRGB pairs. They check the proposed pairings, not every rendered hover/opacity/focus state.

| Pair | Ratio |
| --- | ---: |
| Light primary white on `#496b59` | 5.95:1 |
| Dark primary `#17231a` on `#71977e` | 4.98:1 |
| Light destructive white on `#b34d4d` | 5.14:1 |
| Dark destructive `#17231a` on `#ef9999` | 7.50:1 |
| Light card text on Low / Medium / High candidate fills | 10.19:1 / 10.18:1 / 9.74:1 |
| Dark card text on Low / Medium / High candidate fills | 8.05:1 / 8.31:1 / 9.17:1 |

The current *static preview* forces white text on the dark green New button: white on `#71977e` is **3.27:1**, below the 4.5:1 normal-text target. The app's existing `--accent-contrast: #17231a` is the suitable pairing. The current preview's card text itself has ample contrast; its larger issue is visual saturation and the extra simultaneous colored fills. The proposed card fills are restrained, so clickable/focus/selection affordances must be checked on the rendered card rather than inferred from the fill alone. If a visible outline defines a secondary button against a light surface, `#8b8f87` against `#fcfbf8` measures 3.18:1; the source's `#dadcd4` line is substantially lighter. This outline value is an optional candidate, not a shell-wide line replacement.

## Button and state mapping to review in M5-P01/P02

| Action/state | Treatment |
| --- | --- |
| New task / Save task | One filled green primary action in the active area; theme-specific label color above |
| Edit / Cancel / filter / sort | Neutral surface button; text and a visible border or focus ring convey the control |
| Delete selected / Confirm Delete | Danger only when deletion is the action; explicit text, destructive confirmation route, and theme-specific label color |
| Card selection | Neutral checkbox with green checked/focus state; enlarge its interactive target beyond the 16 px visible square |
| To Do / Done / priority | Neutral text badges; priority card tint and written priority work together |
| Overdue | One red badge in the requested right-aligned badge group, always with its label |

Before accepting this palette, render the card and button states in Chromium at mobile and desktop widths, both themes, with Low/Medium/High, Done, Overdue, selected, hover, keyboard focus, and 200% text zoom. Recheck composited contrast for any transparency or opacity. This is a candidate palette for user review; it does not supersede the existing source-faithfulness and M5 decision gates.
