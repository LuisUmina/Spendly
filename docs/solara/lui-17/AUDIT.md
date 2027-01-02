# Solara C v2 Cobalt visual audit

[LUI-17](https://linear.app/luisangelum/issue/LUI-17) closes the visual migration. The baseline is the merge of LUI-16 into `personal` (`0723d086`). The approved [Cobalt guide](../solara-c-v2-cobalt.html) and [design notes](../../../DESIGN.md) govern the review.

## Audit health score

| Dimension | Baseline | After | Evidence |
| --- | ---: | ---: | --- |
| Accessibility | 2/4 | 3/4 | Focus, zoom, contrast, and form label fixes. Framework accessibility findings remain. |
| Performance | 3/4 | 3/4 | The production build succeeds and reports large chunks. Browser sessions did not measure Core Web Vitals. |
| Theming | 3/4 | 4/4 | The affected surfaces use semantic tokens, and explicit and automatic themes work in both SPAs. |
| Responsive design | 3/4 | 3/4 | No page overflow in the tested sizes. Some labels truncate at 320 px with the largest app text size. |
| Implementation integrity | 3/4 | 3/4 | Shared theme tokens, existing framework controls and chart rendering were retained. |
| **Total** | **14/20** | **16/20** | **Acceptable** under the Impeccable rubric while P1 accessibility debt remains. |

**Implementation integrity passes for the Cobalt visual migration.** Semantic tokens drive the affected surfaces, focus indicators and annotations. The detector flagged literal values throughout the source, including upstream renderer and chart series colors. Those palette values are part of the existing data presentation.

## Findings and polish

| Severity | Finding and location | User impact and correction |
| --- | --- | --- |
| P1 | Keyboard focus in the narrow desktop drawer, `MainPageLayout.vue` | Tab could reach content behind the scrim. The drawer takes focus, cycles Tab and Shift+Tab, closes with Escape and returns focus to its opener. The desktop sidebar and its toggle now share a breakpoint. |
| P1 | Zoom restricted in all three HTML entry points | Removed viewport limits so users can magnify the interface. |
| P1 | Sidebar filters and selection controls on desktop | Accounts, transaction dates and chart data types use keyboard-accessible buttons with pressed states. Filter selects reference their visible labels. |
| P1 | Contrast in mobile statistics, mobile menu indicators and sign-in | Sign-in actions, chart annotations and disclosure indicators use semantic tokens. The sample dark chart annotation rose from 3.67:1 to 16.29:1. The reported 100% and $176.88, the category color and the drawn chart match the baseline. |
| P2 | Desktop sign-in and loading states | Underlined sign-in links are distinguishable without color, and utility links provide a 24 px target. Field hints stay hidden until the floating label moves. Loading placeholders use a Cobalt surface and their shimmer respects reduced motion. |

The six comparison profiles covered 48 screen states per revision. axe-core stopped reporting contrast, viewport zoom, input label, link distinction and target-size findings across the sampled states. The sample showed no page-level overflow, uncaught browser errors or failed API requests on normal navigation. Desktop and mobile chart surfaces rendered in both themes and the chart counts matched the baseline. The transaction filter, row swipe actions, theme preferences and a custom mobile widget background still worked with local demo data.

## Coverage and remaining debt

- Chrome desktop via Playwright at 1440 px in light and dark modes and 980 px in dark mode. Covered sign-in, overview, transactions, accounts, statistics, insights, preferences and data management.
- Chromium mobile emulation at 390 px in light and dark modes and at 320 px in dark mode with the largest app text setting. Covered sign-in, overview, transactions, accounts, statistics, settings, transaction editor and data management.
- Focus checks used actual keyboard events. Touch checks used emulated swipe and safe-area constraints. The review used browser emulation for mobile and did not include physical devices or assistive technology sessions.
- P1 legacy findings remain on framework-generated markup. These include unnamed back links in Framework7, unnamed tooltip containers and ARIA or list structure warnings in the Vuetify navigation. They were present in the baseline and are outside the visual migration. The findings are not a conformance assessment.
- P2 legacy labels still truncate in compact mobile toolbars and transaction rows with the largest text setting. Localized layouts and physical-device zoom warrant a separate reflow check. Build warnings around Vite configuration and chunk sizes remain.

Impeccable Audit preceded Impeccable Polish. The corrections preserve the existing data, chart calculations, routing, and account and registration rules. Changes are limited to frontend presentation and accessibility.

## Visual evidence

- [Light desktop sign-in, before and after](desktop-sign-in-light.jpg)
- [Dark mobile statistics, before and after](mobile-statistics-dark.jpg)
- [Keyboard focus in the desktop drawer at 980 px](responsive-dark.jpg)
