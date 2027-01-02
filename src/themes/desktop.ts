import { brandThemeTokens } from './brand-tokens.generated.ts';

import { ThemeType } from '@/core/theme.ts';

function createDesktopTheme(theme: ThemeType) {
    const { color } = brandThemeTokens[theme];
    const { accent, bg, border, feedback, surface, text } = color;
    const dark = theme === ThemeType.Dark;

    return {
        dark,
        colors: {
            'primary': accent.primary,
            'on-primary': accent.onPrimary,
            'secondary': accent.secondary,
            'on-secondary': text.inverse,
            'secondary-darken-1': accent.onSecondaryContainer,
            'success': feedback.success,
            'success-darken-1': feedback.success,
            'on-success': text.inverse,
            'info': text.link,
            'info-darken-1': text.link,
            'on-info': accent.onPrimary,
            'warning': feedback.warning,
            'on-warning': text.inverse,
            'error': feedback.error,
            'error-darken-1': feedback.error,
            'on-error': feedback.onError,
            'teal': feedback.success,
            'background': bg.canvas,
            'on-background': text.primary,
            'surface': surface.default,
            'on-surface': text.primary,
            'surface-light': surface.raised,
            'on-surface-light': text.primary,
            'surface-bright': surface.highest,
            'on-surface-bright': text.primary,
            'surface-variant': surface.raised,
            'on-surface-variant': text.secondary,
            'notification-background': surface.highest,
            'on-notification-background': text.primary,
            'grey': text.tertiary,
            'grey-50': surface.muted,
            'grey-200': surface.raised,
            'grey-500': text.tertiary,
            'grey-700': text.secondary,
            'skin-bordered-background': surface.default,
            'skin-bordered-surface': surface.default,
            'expansion-panel-text-custom-bg': surface.container
        },
        variables: {
            'code-color': text.link,
            'overlay-scrim-background': brandThemeTokens.dark.color.bg.dim,
            'overlay-scrim-opacity': 0.52,
            'tooltip-background': dark ? surface.highest : text.primary,
            'tooltip-color': dark ? text.primary : surface.default,
            'hover-opacity': 0.08,
            'focus-opacity': 0.1,
            'selected-opacity': 0.08,
            'activated-opacity': 0.08,
            'pressed-opacity': 0.14,
            'dragged-opacity': 0.1,
            'disabled-opacity': 0.4,
            'border-color': border.subtle,
            'border-opacity': 1,
            'table-header-background': surface.container,
            'high-emphasis-opacity': 1,
            'medium-emphasis-opacity': 0.85,
            'shadow-key-umbra-color': brandThemeTokens.dark.color.bg.dim
        }
    };
}

export const desktopThemes = {
    [ThemeType.Light]: createDesktopTheme(ThemeType.Light),
    [ThemeType.Dark]: createDesktopTheme(ThemeType.Dark)
};
