---
name: "Solara C v2 — Cobalt"
description: "Material 3 visual reference for the Spendly interface."
colors:
  canvas-light: "#F5F6F8"
  canvas-dark: "#111318"
  canvas-dim-light: "#E8EBF0"
  canvas-dim-dark: "#0C0E13"
  surface-lowest-light: "#FFFFFF"
  surface-lowest-dark: "#0C0E13"
  navigation-light: "#ECEFF4"
  navigation-dark: "#171A21"
  card-light: "#FFFFFF"
  card-dark: "#1D2028"
  surface-tonal-light: "#EFF1F5"
  surface-tonal-dark: "#1D2028"
  surface-raised-light: "#E8ECF3"
  surface-raised-dark: "#272B36"
  surface-highest-light: "#E0E5EF"
  surface-highest-dark: "#303543"
  text-light: "#161B26"
  text-dark: "#F1F3F8"
  text-secondary-light: "#384253"
  text-secondary-dark: "#C2C9D7"
  text-supporting-light: "#505C70"
  text-supporting-dark: "#A8B1C3"
  control-outline-light: "#68768C"
  control-outline-dark: "#8390A6"
  divider-light: "#CCD3DF"
  divider-dark: "#414959"
  cobalt-light: "#2549D4"
  cobalt-dark: "#AAB9FF"
  on-cobalt-light: "#FFFFFF"
  on-cobalt-dark: "#15235B"
  cobalt-container-light: "#E1E8FF"
  cobalt-container-dark: "#202D59"
  on-cobalt-container-light: "#1D36A1"
  on-cobalt-container-dark: "#DCE3FF"
  selected-navigation-light: "#E5EAFA"
  selected-navigation-dark: "#2C354D"
  on-selected-navigation-light: "#283958"
  on-selected-navigation-dark: "#DEE7FB"
  income-light: "#116044"
  income-dark: "#84D8AD"
  income-container-light: "#E0F2E9"
  income-container-dark: "#203B31"
  on-income-container-light: "#134C38"
  on-income-container-dark: "#BCEBD3"
  expense-light: "#A52F43"
  expense-dark: "#FFABB9"
  expense-container-light: "#FBE5EA"
  expense-container-dark: "#48242D"
  on-expense-container-light: "#7D2533"
  on-expense-container-dark: "#FFD7DF"
  error-light: "#A53042"
  error-dark: "#FFACB8"
  on-error-light: "#FFFFFF"
  on-error-dark: "#521423"
  error-container-light: "#FBE5EA"
  error-container-dark: "#48242D"
  on-error-container-light: "#7D2533"
  on-error-container-dark: "#FFD7DF"
  warning-light: "#7D481B"
  warning-dark: "#FFBE89"
  warning-container-light: "#F8E9DA"
  warning-container-dark: "#432E24"
  on-warning-container-light: "#653415"
  on-warning-container-dark: "#FFDBC0"
typography:
  statistics-total:
    fontFamily: "Roboto, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: "48px"
    letterSpacing: "-0.8px"
    fontFeature: '"tnum" 1, "ss01" 1'
  mobile-total:
    fontFamily: "Roboto, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "clamp(30px, 10vw, 40px)"
    fontWeight: 650
    lineHeight: 1.12
    letterSpacing: "-0.035em"
    fontFeature: '"tnum" 1, "ss01" 1'
  summary-amount:
    fontFamily: "Roboto, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "clamp(22px, 3vw, 34px)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.035em"
    fontFeature: '"tnum" 1, "ss01" 1'
  summary-amount-compact:
    fontFamily: "Roboto, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "clamp(17px, 4vw, 25px)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.035em"
    fontFeature: '"tnum" 1, "ss01" 1'
  screen-title:
    fontFamily: "Roboto, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "28px"
    letterSpacing: "-0.025em"
  screen-title-compact:
    fontFamily: "Roboto, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: "28px"
    letterSpacing: "-0.025em"
  card-title:
    fontFamily: "Roboto, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 650
    lineHeight: "20px"
    letterSpacing: "0.1px"
  body:
    fontFamily: "Roboto, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "0.15px"
  metadata:
    fontFamily: "Roboto, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "20px"
  label:
    fontFamily: "Roboto, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: "20px"
    letterSpacing: "0.6px"
  code:
    fontFamily: "Consolas, ui-monospace, monospace"
    fontSize: "12px"
    lineHeight: 1.45
rounded:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  summary: "24px"
  xl: "28px"
  navigation: "32px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
components:
  primary-button-light:
    backgroundColor: "{colors.cobalt-light}"
    textColor: "{colors.on-cobalt-light}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "44px"
  primary-button-dark:
    backgroundColor: "{colors.cobalt-dark}"
    textColor: "{colors.on-cobalt-dark}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "44px"
  input-light:
    backgroundColor: "{colors.surface-raised-light}"
    textColor: "{colors.text-light}"
    rounded: "{rounded.xs}"
    padding: "0 8px"
    height: "40px"
  input-dark:
    backgroundColor: "{colors.surface-raised-dark}"
    textColor: "{colors.text-dark}"
    rounded: "{rounded.xs}"
    padding: "0 8px"
    height: "40px"
  selected-chip-light:
    backgroundColor: "{colors.selected-navigation-light}"
    textColor: "{colors.on-selected-navigation-light}"
    rounded: "{rounded.xs}"
    padding: "6px 14px"
  selected-chip-dark:
    backgroundColor: "{colors.surface-highest-dark}"
    textColor: "{colors.text-dark}"
    rounded: "{rounded.xs}"
    padding: "6px 14px"
  card-light:
    backgroundColor: "{colors.card-light}"
    textColor: "{colors.text-light}"
    rounded: "{rounded.lg}"
    padding: "20px"
  card-dark:
    backgroundColor: "{colors.card-dark}"
    textColor: "{colors.text-dark}"
    rounded: "{rounded.lg}"
    padding: "20px"
  mobile-summary-light:
    backgroundColor: "{colors.cobalt-container-light}"
    textColor: "{colors.on-cobalt-container-light}"
    rounded: "{rounded.summary}"
    padding: "20px"
  mobile-summary-dark:
    backgroundColor: "{colors.cobalt-container-dark}"
    textColor: "{colors.on-cobalt-container-dark}"
    rounded: "{rounded.summary}"
    padding: "20px"
---

# Design System: Solara C v2 — Cobalt

## Overview
**Creative North Star: "Solara C v2 — Cobalt"**

Solara C v2 uses Material 3 tonal surfaces and reserves cobalt for primary actions, focus, selection, and the balance summary. Neutral surfaces leave room for the amounts and labels that people scan when reviewing their finances.

The [approved interactive guide](docs/solara/solara-c-v2-cobalt.html) takes precedence if anything conflicts. This document specifies the approved migration target. The [token source](docs/solara/design-tokens.cobalt.json) generates the shared CSS and TypeScript. The desktop Vuetify theme uses these tokens. The Framework7 styles are tracked separately in LUI-16.

**Key Characteristics:**

- Neutral paper and graphite surfaces with cobalt accents.
- Tabular figures, concise transaction labels, and restrained elevation.
- Matching semantic roles across light and dark.

## Colors

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | `#F5F6F8` | `#111318` |
| Card | `#FFFFFF` | `#1D2028` |
| Primary text | `#161B26` | `#F1F3F8` |
| Supporting text | `#505C70` | `#A8B1C3` |
| Primary action and focus | `#2549D4` | `#AAB9FF` |
| Text on primary action | `#FFFFFF` | `#15235B` |
| Balance container | `#E1E8FF` | `#202D59` |
| Control outline | `#68768C` | `#8390A6` |
| Decorative divider | `#CCD3DF` | `#414959` |
| Income | `#116044` | `#84D8AD` |
| Expense | `#A52F43` | `#FFABB9` |

Reserve green and coral for financial meaning, with signs and labels. Amber remains an optional warning role only. The generator checks the visual guide's key text, action, and control pairs. Use at least 4.5:1 for normal text and 3:1 for a focus indicator or a control boundary that conveys essential information.

## Typography

Use Roboto with Segoe UI and system sans-serif fallbacks. Use Consolas or a system monospace for code and token labels. Use tabular figures for amounts.

| Role | Size and line height | Weight |
| --- | --- | --- |
| Statistics total | 40 / 48 px | 600 |
| Mobile total | 30–40 px at 1.12 | 650 |
| Summary card amount | 22–34 px at 1.15, or 17–25 px when compact | 600 |
| Screen title | 22 / 28 px, or 20 / 28 px when compact | 600 |
| Card title | 15 / 20 px | 650 |
| Body | 14 / 20 px | 400 |
| Metadata | 12 / 20 px | 400 |
| Short label | 11 / 20 px | 600 |

## Layout

The approved guide uses a spacing scale of 4, 8, 12, 16, 20, 24, 32, and 40 px. The reference desktop rail measures 88 px and the header measures 64 px. At 1180 px the summary changes to two columns. At 700 px it uses a 64 px rail and 12 px gutter. The mobile example uses a 16 px content gutter and 44 px minimum navigation targets. These measurements describe the reference. Preserve the existing navigation structure during the rollout.

## Elevation & Depth

Light cards use `0 1px 2px #161B260D, 0 8px 24px #161B260A`. Dark cards use tonal surfaces and a 1 px boundary. Keep the selected, raised and card surfaces distinguishable without adding decorative effects.

## Shapes

Use 8 px radii for filter controls, 12 px for standard actions and account icons, 16 px for floating actions, 20 px for cards, 24 px for the mobile summary, 28 px for search, and 32 px for the mobile navigation container where applicable.

## Components

- **Actions.** The primary example is 44 px high with a 12 px radius. Use solid cobalt and the matching foreground. The disabled example uses the raised surface and supporting text.
- **Filters.** Use an 8 px radius. The selected light filter uses the tonal selected surface. In dark mode it uses the highest surface with a cobalt outline. Expose selection with `aria-pressed` where applicable.
- **Inputs.** Use a 40 px minimum height, an 8 px radius and a distinct control outline. Use a 2 px focus ring offset by 3 px. Pair an invalid border with descriptive error text.
- **Cards and amounts.** Use 20 px card padding, tabular amounts, and neutral grouping. Keep income, expense and transfer labels visible.
- **Motion.** Theme and filter changes in the reference are instant. Honor reduced-motion preferences in future implementations.

## Do's and Don'ts

### Do:

- **Do** use cobalt for one clear primary action and a visible focus ring.
- **Do** label financial amounts and preserve signs and user color preferences.
- **Do** use tonal differences and borders to group content in dark mode.

### Don't:

- **Don't** use the previous amber brand accent.
- **Don't** treat a decorative divider as a control outline.
- **Don't** infer a new chart, widget, or navigation behavior from the mockup.
