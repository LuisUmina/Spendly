/*
 * Generated TypeScript brand tokens. Do not edit directly.
 * Source: docs/solara/design-tokens.cobalt.json
 * Source version: 2.0.0
 * Run: npm run brand:tokens
 */
export const brandTokenMeta = {
    "name": "Solara C v2 — Cobalt",
    "version": "2.0.0",
    "reference": "docs/solara/solara-c-v2-cobalt.html",
    "issue": "LUI-14"
} as const;

export const brandThemeTokens = {
    "light": {
        "color": {
            "bg": {
                "canvas": "#F5F6F8",
                "subtle": "#ECEFF4",
                "dim": "#E8EBF0",
                "inverse": "#2549D4"
            },
            "surface": {
                "default": "#FFFFFF",
                "lowest": "#FFFFFF",
                "muted": "#ECEFF4",
                "container": "#EFF1F5",
                "raised": "#E8ECF3",
                "highest": "#E0E5EF"
            },
            "text": {
                "primary": "#161B26",
                "secondary": "#384253",
                "tertiary": "#505C70",
                "inverse": "#FFFFFF",
                "link": "#2549D4"
            },
            "border": {
                "subtle": "#CCD3DF",
                "control": "#68768C",
                "focus": "#2549D4"
            },
            "accent": {
                "primary": "#2549D4",
                "onPrimary": "#FFFFFF",
                "primaryContainer": "#E1E8FF",
                "onPrimaryContainer": "#1D36A1",
                "secondary": "#475670",
                "secondaryContainer": "#E5EAFA",
                "onSecondaryContainer": "#283958",
                "tertiary": "#45576C",
                "tertiaryContainer": "#E2E9F3"
            },
            "feedback": {
                "success": "#116044",
                "successContainer": "#E0F2E9",
                "onSuccessContainer": "#134C38",
                "warning": "#7D481B",
                "warningContainer": "#F8E9DA",
                "onWarningContainer": "#653415",
                "error": "#A53042",
                "onError": "#FFFFFF",
                "errorContainer": "#FBE5EA",
                "onErrorContainer": "#7D2533"
            },
            "financial": {
                "income": "#116044",
                "incomeContainer": "#E0F2E9",
                "onIncomeContainer": "#134C38",
                "expense": "#A52F43",
                "expenseContainer": "#FBE5EA",
                "onExpenseContainer": "#7D2533",
                "transfer": "#2549D4"
            }
        },
        "shadow": {
            "card": "0 1px 2px #161B260D, 0 8px 24px #161B260A",
            "navigation": "0 1px 2px #161B260D, 0 8px 24px #161B260A",
            "floatingAction": "0 4px 12px #2549D438"
        }
    },
    "dark": {
        "color": {
            "bg": {
                "canvas": "#111318",
                "subtle": "#171A21",
                "dim": "#0C0E13",
                "inverse": "#AAB9FF"
            },
            "surface": {
                "default": "#1D2028",
                "lowest": "#0C0E13",
                "muted": "#171A21",
                "container": "#1D2028",
                "raised": "#272B36",
                "highest": "#303543"
            },
            "text": {
                "primary": "#F1F3F8",
                "secondary": "#C2C9D7",
                "tertiary": "#A8B1C3",
                "inverse": "#15235B",
                "link": "#AAB9FF"
            },
            "border": {
                "subtle": "#414959",
                "control": "#8390A6",
                "focus": "#AAB9FF"
            },
            "accent": {
                "primary": "#AAB9FF",
                "onPrimary": "#15235B",
                "primaryContainer": "#202D59",
                "onPrimaryContainer": "#DCE3FF",
                "secondary": "#BEC9E2",
                "secondaryContainer": "#2C354D",
                "onSecondaryContainer": "#DEE7FB",
                "tertiary": "#B5C3D7",
                "tertiaryContainer": "#283343"
            },
            "feedback": {
                "success": "#84D8AD",
                "successContainer": "#203B31",
                "onSuccessContainer": "#BCEBD3",
                "warning": "#FFBE89",
                "warningContainer": "#432E24",
                "onWarningContainer": "#FFDBC0",
                "error": "#FFACB8",
                "onError": "#521423",
                "errorContainer": "#48242D",
                "onErrorContainer": "#FFD7DF"
            },
            "financial": {
                "income": "#84D8AD",
                "incomeContainer": "#203B31",
                "onIncomeContainer": "#BCEBD3",
                "expense": "#FFABB9",
                "expenseContainer": "#48242D",
                "onExpenseContainer": "#FFD7DF",
                "transfer": "#AAB9FF"
            }
        },
        "shadow": {
            "card": "none",
            "navigation": "0 1px 0 rgba(255,255,255,.04), 0 8px 24px rgba(0,0,0,.40)",
            "floatingAction": "0 4px 16px rgba(0, 0, 0, .45)"
        }
    }
} as const;

export const brandSharedTokens = {
    "typography": {
        "fontFamily": {
            "sans": "Roboto, \"Segoe UI\", system-ui, sans-serif",
            "mono": "Consolas, ui-monospace, monospace"
        },
        "scale": {
            "statisticsTotal": {
                "size": "40px",
                "lineHeight": "48px",
                "weight": 600,
                "tracking": "-0.8px"
            },
            "mobileTotal": {
                "size": "clamp(30px, 10vw, 40px)",
                "lineHeight": 1.12,
                "weight": 650,
                "tracking": "-0.035em"
            },
            "summaryAmount": {
                "size": "clamp(22px, 3vw, 34px)",
                "lineHeight": 1.15,
                "weight": 600,
                "tracking": "-0.035em"
            },
            "summaryAmountCompact": {
                "size": "clamp(17px, 4vw, 25px)",
                "lineHeight": 1.15,
                "weight": 600,
                "tracking": "-0.035em"
            },
            "screenTitle": {
                "size": "22px",
                "lineHeight": "28px",
                "weight": 600,
                "tracking": "-0.025em"
            },
            "screenTitleCompact": {
                "size": "20px",
                "lineHeight": "28px",
                "weight": 600,
                "tracking": "-0.025em"
            },
            "cardTitle": {
                "size": "15px",
                "lineHeight": "20px",
                "weight": 650,
                "tracking": "0.1px"
            },
            "body": {
                "size": "14px",
                "lineHeight": "20px",
                "weight": 400,
                "tracking": "0.15px"
            },
            "metadata": {
                "size": "12px",
                "lineHeight": "20px",
                "weight": 400
            },
            "label": {
                "size": "11px",
                "lineHeight": "20px",
                "weight": 600,
                "tracking": "0.6px"
            }
        }
    },
    "radius": {
        "xs": "8px",
        "sm": "12px",
        "md": "16px",
        "lg": "20px",
        "summary": "24px",
        "xl": "28px",
        "navigation": "32px",
        "pill": "999px"
    },
    "space": {
        "1": "4px",
        "2": "8px",
        "3": "12px",
        "4": "16px",
        "5": "20px",
        "6": "24px",
        "8": "32px",
        "10": "40px"
    },
    "layout": {
        "sidebarWidth": "88px",
        "sidebarCompactWidth": "64px",
        "headerHeight": "64px",
        "gutter": "24px",
        "gutterCompact": "12px",
        "gutterMobile": "16px",
        "desktopCardsBreakpoint": "1180px",
        "compactBreakpoint": "700px",
        "mobileTitleBreakpoint": "480px"
    },
    "motion": {
        "durations": {
            "theme": "0ms",
            "selection": "0ms"
        },
        "easing": {
            "standard": "cubic-bezier(0.2, 0, 0, 1)"
        },
        "patterns": {
            "reduceMotion": "instant"
        }
    },
    "components": {
        "button": {
            "height": "44px",
            "radius": "12px"
        },
        "input": {
            "height": "40px",
            "radius": "8px",
            "borderWidth": "1px"
        },
        "focus": {
            "width": "2px",
            "offset": "3px",
            "searchOffset": "2px"
        },
        "chip": {
            "radius": "8px"
        },
        "card": {
            "radius": "20px",
            "padding": "20px",
            "borderWidth": "1px"
        },
        "summaryCard": {
            "minHeight": "120px",
            "gap": "16px",
            "compactGap": "8px"
        },
        "mobileSummary": {
            "radius": "24px",
            "cardGap": "10px"
        },
        "search": {
            "height": "40px",
            "radius": "28px"
        },
        "floatingAction": {
            "size": "56px",
            "mobileSize": "52px",
            "radius": "16px"
        },
        "mobileNavigation": {
            "height": "64px",
            "radius": "32px",
            "targetHeight": "44px"
        },
        "icon": {
            "regular": "20px",
            "compact": "16px",
            "accountRadius": "12px"
        }
    }
} as const;

export type BrandThemeName = keyof typeof brandThemeTokens;
