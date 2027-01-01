# Solara visual migration

[Solara — Migración estética (Material 3)](https://linear.app/luisangelum/project/solara-migracion-estetica-material-3-cb03ddcce84e) is the only active backlog. Use GitHub for code and focused pull requests into `personal`, with a link to the matching Linear task. Keep `main` as the upstream mirror.

Apply the Solara aesthetic to the current desktop and mobile screens. Cover colors, contrast, tonal surfaces, typography, density, radii, borders, focus and existing controls. Keep the current structure, navigation, visible product identity, charts, widgets, data and behavior. The earlier mockup's chart ideas and product changes are reference material for a separate decision.

**Solara C v2 — Cobalt** is the approved visual reference. Open the [approved HTML](solara-c-v2-cobalt.html) in a browser and select **Guía visual** for color roles, typography, spacing and component states. This file is an exact copy of the approved attachment in [LUI-14](https://linear.app/luisangelum/issue/LUI-14). The brand accent is `#2549D4` in light mode and `#AAB9FF` in dark mode. The [original Solara C v2 guide](https://linear.app/luisangelum/document/guia-visual-solara-lui-13-a95a76e503f2) documents the earlier exploration and layout. Validate token values and contrast on the actual surfaces during implementation.

| Order | Linear task | Scope |
| --- | --- | --- |
| 1 | [LUI-14](https://linear.app/luisangelum/issue/LUI-14) | Define and validate the light and dark Solara tokens. Reuse the generator and stale-output check from [PR #23](https://github.com/LuisUmina/Spendly/pull/23). |
| 2 | [LUI-15](https://linear.app/luisangelum/issue/LUI-15) | Apply the theme and style existing desktop components through Vuetify. |
| 3 | [LUI-16](https://linear.app/luisangelum/issue/LUI-16) | Apply the theme and style existing mobile components through Framework7. |
| 4 | [LUI-17](https://linear.app/luisangelum/issue/LUI-17) | Review the full visual migration in both themes, including keyboard focus, responsive layouts, text sizes and the existing graphics and preferences. |

Begin LUI-15 after the LUI-14 review and approval. Run `$impeccable critique` on each screen covered by LUI-15 and LUI-16. In LUI-17, run `$impeccable audit` before `$impeccable polish`. Use the approved Cobalt guide as the reference when deciding which findings to act on.

The September GitHub issues were removed when work moved to Linear. Their repository drafts remain as historical reference.
