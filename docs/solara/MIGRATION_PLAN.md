# Solara visual migration

[Solara — Migración estética (Material 3)](https://linear.app/luisangelum/project/solara-migracion-estetica-material-3-cb03ddcce84e) is the only active backlog. Use GitHub for code and focused pull requests into `personal`, with a link to the matching Linear task. Keep `main` as the upstream mirror.

Apply the Solara aesthetic to the current desktop and mobile screens. Cover colors, contrast, tonal surfaces, typography, density, radii, borders, focus and existing controls. Keep the current structure, navigation, visible product identity, charts, widgets, data and behavior. The earlier mockup's chart ideas and product changes are reference material for a separate decision.

The [original Solara C v2 guide](https://linear.app/luisangelum/document/guia-visual-solara-lui-13-a95a76e503f2) provides the design direction. Use the revised style preview attached to the first Linear task to compare the appearance in light and dark. The preview shows illustrative amounts and surfaces. Confirm token values and contrast when implementing the theme.

| Order | Linear task | Scope |
| --- | --- | --- |
| 1 | [LUI-14](https://linear.app/luisangelum/issue/LUI-14) | Define and validate the light and dark Solara tokens. Reuse the generator and stale-output check from [PR #23](https://github.com/LuisUmina/Spendly/pull/23). |
| 2 | [LUI-15](https://linear.app/luisangelum/issue/LUI-15) | Apply the theme and style existing desktop components through Vuetify. |
| 3 | [LUI-16](https://linear.app/luisangelum/issue/LUI-16) | Apply the theme and style existing mobile components through Framework7. |
| 4 | [LUI-17](https://linear.app/luisangelum/issue/LUI-17) | Review the full visual migration in both themes, including keyboard focus, responsive layouts, text sizes and the existing graphics and preferences. |

Desktop and mobile can proceed in parallel once the tokens are available. Run scoped visual and accessibility checks with each change. The September GitHub issues were removed when work moved to Linear. Their repository drafts remain as historical reference.
