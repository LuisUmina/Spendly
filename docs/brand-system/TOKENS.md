# Brand Token Runtime Layer

The runtime source is [the Solara Cobalt token file](../solara/design-tokens.cobalt.json), transcribed from the [approved visual guide](../solara/solara-c-v2-cobalt.html). `design-tokens.v3.generic.json` remains part of the historical brand system. Both generated runtime files are committed so CSS and framework configuration use the same versioned values without adding a dependency.

## Commands

- `npm run brand:tokens` regenerates the runtime artifacts.
- `npm run brand:tokens:check` compares the committed artifacts with the canonical JSON and exits with an error when they are missing or stale.

Run both commands from the repository root. Generated files include their source path and source version; do not edit them directly.

## Generated artifacts

- `src/styles/brand/tokens.generated.css` exposes CSS custom properties for light and dark colors and shadows, plus shared typography, spacing, radius, layout, motion, and component values.
- `src/themes/brand-tokens.generated.ts` exposes structured theme and shared values for framework configuration that runs before application CSS is available.

The CSS defines shared values on `:root`. Light values are available on `:root` and `.v-theme--light`. Dark values override them on `:root.dark` and `.v-theme--dark`. LUI-14 leaves both artifacts unimported. LUI-15 and LUI-16 will connect their respective frameworks.

## Naming

Names describe purpose and retain the hierarchy of the canonical JSON:

- Colors: `--brand-color-<group>-<role>`
- Typography: `--brand-font-family-<role>` and `--brand-type-<role>-<property>`
- Spacing and geometry: `--brand-space-<step>` and `--brand-radius-<role>`
- Shadows and layout: `--brand-shadow-<role>` and `--brand-layout-<role>`
- Motion: `--brand-motion-duration-<role>`, `--brand-motion-easing-<role>`, and `--brand-motion-pattern-<role>`
- Components: `--brand-component-<component>-<property>`

Camel-case source keys become kebab-case CSS segments. The TypeScript exports retain the source structure and key casing.

## Theme and accessibility validation

Generation checks light/dark role parity and contrast for text, actions, selected navigation, focus, control borders, and default income and expense colors. Text pairs must meet 4.5:1, and focus and control borders must meet 3:1. Decorative dividers use a separate role. Chart palettes and user color preferences remain part of the existing app.

## Compatibility aliases

Existing `--ebk-*` variables remain unchanged until the desktop and mobile theme migration issues map them to semantic brand tokens. A compatibility alias should reference a `--brand-*` token instead of copying its raw value. Keep an alias while any current consumer needs it and remove it only in a later focused issue after usage reaches zero.
