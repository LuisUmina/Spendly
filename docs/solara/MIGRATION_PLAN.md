# Solara migration plan

[Solara C v2](https://linear.app/luisangelum/document/guia-visual-solara-lui-13-a95a76e503f2) is the chosen design reference. It uses Material 3 as its visual direction, with warm light surfaces and a neutral dark theme with amber accents. The [review decision](https://linear.app/luisangelum/issue/LUI-7) and [technical assessment](https://linear.app/luisangelum/issue/LUI-12) record how the design was selected and how it fits the existing application. The reference HTML and screenshots are attached to [LUI-13](https://linear.app/luisangelum/issue/LUI-13).

Use **Linear** for the active backlog and design decisions. Keep the existing Linear project as the exploration record and use its proposed follow-up project, **Solara — Implementación del rediseño visual**, for implementation. Use **GitHub** for the code and focused PRs into `personal`. Link each PR to its Linear issue. Keep `main` as the upstream mirror.

## What to do with the September GitHub issues

These are proposed dispositions. Close superseded issues after their destination in Linear has a link. Keep the original issue descriptions and discussion for reference.

| GitHub issues | Disposition | Destination or rationale |
| --- | --- | --- |
| #1 | Keep closed | [PR #23](https://github.com/LuisUmina/Spendly/pull/23) delivered the generator and stale-output check. Reuse that mechanism with Solara values. |
| #2, #3 | Replace | Desktop and mobile theme adapters belong in **1. Foundations and themes**. Start with the desktop adapter after the tokens are ready. |
| #4 | Replace | Typography, density, focus and reduced-motion checks belong in **2. Typography and density**. Follow Solara's motion guidance. |
| #5–#7, #10, #11, #13, #15–#17 | Close as separate backlog items | Keep the useful checks for forms, overlays, tables, loading and other states. Pull them into the relevant surface rollout only when needed. |
| #8, #9 | Replace | Desktop rail and mobile toolbar belong in **4. Navigation**. Preserve access to existing destinations. |
| #12 | Replace | Move chart work to **6. Charts**. Use the historical spending average for the comparison line and retain user-selected colors. |
| #14 | Replace | Move dashboard work to **5. Core surfaces**. Preserve the configurable overview and split desktop and mobile work as needed. |
| #18 | Close as superseded | The task names Spendly as the visible brand. Replace it with **3. Visible identity** for Solara and reuse the metadata checks. |
| #19 | Replace | Reuse the checks in **7. Visual verification**. Run scoped checks throughout the rollout as well. |

## Approved palette

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | `#FFF8F3` | `#111318` |
| Card surface | `#FFFFFF` | `#1E1F25` |
| Primary text | `#221A14` | `#E3E2E8` |
| Brand accent | `#8B5000` | `#E8B44A` |
| Outline variant | `#D7C3B6` | `#45464F` |
| Income default | `#0F6B3C` | `#7DDAA5` |
| Expense default | `#B42318` | `#FFB4A8` |

The Linear guide holds the full palette, type scale, spacing and component reference. Treat its chart colors as examples and keep user preferences for financial colors. A proposed accessibility adjustment is to darken the light tertiary text from `#847469` to `#6B5D53`. On the light `surface-container` (`#FBE9DC`), the contrast rises from 3.80:1 to 5.37:1. This proposal applies to text and leaves the separate outline role as specified. Validate the actual text/surface pairs in the app before adopting it.

## Rollout

1. **Foundations and themes.** Define and validate shared Solara colors and tonal surfaces. Apply them in a focused desktop Vuetify PR, then a mobile Framework7 PR. Preserve light, dark and system modes and keep Framework7's iOS theme.
2. **Typography and density.** Map the type scale, tabular figures, spacing and radii. Check keyboard focus and the mobile font-size preference.
3. **Visible identity.** Apply Solara to the UI and install metadata. Keep the current module, binary, configuration and other technical identifiers.
4. **Navigation.** Apply the desktop rail and mobile navigation patterns to the existing destinations and actions.
5. **Core surfaces.** Start with the configurable desktop dashboard, then mobile, transactions and statistics. Bring forward the historical component notes where relevant.
6. **Charts.** Reuse ECharts. Compare cumulative spending with the average of previous months. Keep real budgeting as a separate product decision, including the budget labels and statuses shown in the mockup.
7. **Visual verification.** Check desktop and mobile in both themes, responsive widths, keyboard use, reduced motion, custom financial colors, and empty or limited data.

## First Linear issue draft: Establish Solara theme tokens

**Goal.** Make the approved light and dark palette available as a shared source for both theme adapters. The generator already lives in `personal` through #1, and the desktop and mobile entry points still own their existing runtime palettes.

**Scope.** Create a canonical Solara token source from the Linear guide. Reuse the existing generator and freshness check for committed CSS and TypeScript outputs. Keep the September source and its history available as reference. Cover canvas, tonal surfaces, text, outlines, focus, brand accents and default financial colors. Record the contrast decision for light tertiary text before applying the palette.

**Acceptance.** Light and dark roles match. Generated outputs are deterministic and the stale check catches source changes. Contrast is checked on intended surfaces for body text, button labels and focus. The running application remains visually identical until the first adapter PR. Run the token check, frontend tests, type checking and lint. The first visible PR then applies the new tokens to Vuetify in light, dark and system modes, with desktop captures and a mobile smoke check.
