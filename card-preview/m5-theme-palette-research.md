# M5 shell theme palette — candidate

The user clarified that the priority cards should keep their existing green, yellow, and red fills. This study changes the *surrounding Daily theme* in the standalone M5 preview. It does not change application CSS, schema, queries, or the reference HTML.

## Research basis

- [Material Design 3 color roles](https://m3.material.io/styles/color/the-color-system/) distinguish surface, on-surface text, primary action, and on-primary text roles for light and dark schemes. The preview uses one shell palette for navigation, filters, and actions, leaving the task cards as their own surfaces.
- [U.S. Web Design System color guidance](https://designsystem.digital.gov/components/colors/) treats theme palettes as a coordinated set of roles and cautions that color tone is subjective. The chosen ink-blue accent is a proposed alternative to the existing green action accent beside the green Low cards.
- [WCAG 2.2](https://www.w3.org/TR/wcag/#contrast-minimum) gives a 4.5:1 minimum for normal text; [its use-of-color criterion](https://www.w3.org/TR/wcag/#use-of-color) means priority still needs the written Low/Medium/High labels. Contrast ratios below use opaque sRGB colors; final composited states still need a Chromium review.

## Proposed shell tokens

| Role | Light | Dark |
| --- | --- | --- |
| Page background | `#f5f3ef` warm ivory | `#20252b` charcoal ink |
| Header/sidebar | `#ece9e2` | `#1b2026` |
| Filter/control surface | `#fffdf9` | `#2b3239` |
| Divider | `#d7d8d3` | `#414950` |
| Main text | `#292d30` | `#ecebe5` |
| Muted text | `#62686d` | `#b2b9bc` |
| Action/selection accent | `#365d74` ink blue | `#9bbbd0` soft blue |
| Text on filled action | `#ffffff` | `#182630` |

The `Overdue` badge and delete treatment retain their existing danger colors. The cards retain the exact preview fills: light Low `#dceec8`, Medium `#f4e7ae`, High `#f5c9c5`; dark Low `#354b3b`, Medium `#4a4535`, High `#513b3b`. Their existing card text colors also remain unchanged. See the [light capture](m5-theme-ink-blue-light.png) and [dark capture](m5-theme-ink-blue-dark.png).

## Contrast and inspection

| Pair | Ratio |
| --- | ---: |
| Light main text / page | 12.53:1 |
| Light muted text / page | 5.09:1 |
| White / light filled action | 7.06:1 |
| Dark main text / page | 12.92:1 |
| Dark muted text / page | 7.76:1 |
| Dark filled-action text / action | 7.66:1 |

Chromium captured both themes at 390 px. Computed styles confirmed that all six card fills match the prior preview, and the page has no horizontal overflow at 320, 390, or 780 px. This is the candidate to review for M5's shell/theme contract; no production theme token has changed.
