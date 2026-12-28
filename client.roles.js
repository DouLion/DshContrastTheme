/**
 * Role-to-token mapping.
 *
 * A theme describes itself with a handful of roles — field, frame, text, the
 * accents — and this file expands them into the full alias-token map. Without
 * it, every theme would repeat ~150 near-identical lines and drift from its
 * neighbours on the tokens nobody remembers to set.
 *
 * ## The roles
 *
 * | role | what it is |
 * | --- | --- |
 * | `field` | the conversation surface; the one that has to stay easy on the eyes |
 * | `fieldHi` / `fieldLow` / `fieldDeep` | the field one step up and down |
 * | `frame` | the sidebar column and the title strip |
 * | `frameInk` / `frameInkSoft` / `frameInkMute` | text on the frame |
 * | `text` / `textSoft` / `textMute` | text on the field |
 * | `error` / `warn` / `success` / `info` | status |
 * | `brand` | links and emphasis |
 * | `gold` | selection and the focus ring |
 * | `teal` | the second accent, used sparingly |
 * | `code` / `codeBanner` | code blocks |
 * | `menu` | menus, tooltips and toasts |
 * | `border` | the hairline colour, as an rgba() string |
 * | `onFrame` | the frame's own text, used by the shared frame helper |
 *
 * Every role is a `{ light, dark }` pair so one theme serves both palettes.
 */
window.__ModuleLoader__.load({
  id: 'dsh-contrast-theme',
  chunk: 'client.roles.js',
  factory() {
    /** A light/dark pair. */
    const pair = (light, dark) => ({ light, dark })

    /** One value for both palettes. */
    const both = (value) => ({ light: value, dark: value })

    /** A translucent black, for masks. */
    const mask = (alpha) => both('rgba(0, 0, 0, ' + alpha + ')')

    /**
     * Expand a role table into an alias-token map.
     * @param roles - the theme's role table, as documented above.
     * @returns the token map for `overrideTokens`.
     */
    const buildTokens = (roles) => ({
      /* ---- surfaces ---- */
      '--dsw-alias-bg-base': roles.field,
      '--dsw-alias-bg-layer-1': roles.fieldHi,
      '--dsw-alias-bg-layer-2': roles.fieldLow,
      '--dsw-alias-bg-layer-3': roles.fieldDeep,
      '--dsw-alias-bg-overlay': roles.fieldLow,
      '--dsw-alias-bg-module-platform': roles.fieldLow,
      '--dsw-alias-bg-multi-select': roles.fieldLow,
      '--dsw-alias-bg-document-preview': roles.fieldLow,
      '--dsw-alias-bg-document-selection': roles.selection,
      '--dsw-alias-bg-presentation-stage': roles.fieldDeep,
      '--dsw-alias-bg-skeleton': roles.skeleton,
      '--dsw-alias-bg-mask-1': mask(0.30),
      '--dsw-alias-bg-mask-2': mask(0.14),
      '--dsw-alias-bg-mask-3': mask(0.52),
      '--dsw-alias-bg-mask-drop': roles.maskDrop,
      '--dsw-alias-bg-mask-photo': both('rgba(0, 0, 0, 0.88)'),

      /* ---- hairlines ---- */
      '--dsw-alias-border-l1': roles.borderFaint,
      '--dsw-alias-border-l2': roles.border,
      '--dsw-alias-border-l2-darkmode-thin': roles.borderFaint,
      '--dsw-alias-border-l3': roles.borderStrong,
      '--dsw-alias-border-l4': roles.borderStrong,
      '--dsw-alias-border-inverted': both('rgba(0, 0, 0, 0)'),
      '--dsw-alias-border-inverted2': both('rgba(0, 0, 0, 0.02)'),
      '--dsw-alias-border-selected': roles.textMute,

      /* ---- brand ---- */
      '--dsw-alias-brand-primary': roles.frame,
      '--dsw-alias-brand-text': roles.brand,
      '--dsw-alias-brand-primary-invert': roles.field,
      '--dsw-alias-brand-primary-new-colorprimary-new-color': roles.frame,

      /* ---- text ---- */
      '--dsw-alias-label-primary': roles.text,
      '--dsw-alias-label-secondary': roles.textSoft,
      '--dsw-alias-label-tertiary': roles.textMute,
      '--dsw-alias-label-caption': roles.textMute,
      '--dsw-alias-label-dimmed': roles.textFaint,
      '--dsw-alias-label-on-color': roles.field,
      '--dsw-alias-label-primary-foreground': roles.field,
      '--dsw-alias-label-primary-inverted': roles.text,
      '--dsw-alias-label-primary-bluish': roles.field,
      '--dsw-alias-label-primary-dimmed': roles.textSoft,
      '--dsw-alias-label-shimmer': both('rgba(255, 255, 255, 0.35)'),
      '--dsw-alias-label-deep-diving': roles.textSoft,
      '--dsw-alias-label-deep-diving-shimmer': roles.textSoft,
      '--dsw-alias-label-document-preview': roles.textSoft,
      '--dsw-alias-link': roles.info,

      /* ---- buttons ---- */
      '--dsw-alias-button-primary-fill': roles.frame,
      '--dsw-alias-button-primary-hover': roles.frameDeep,
      '--dsw-alias-button-primary-dimmed': roles.fieldLow,
      '--dsw-alias-button-ghost-active-fill': roles.fieldLow,
      '--dsw-alias-button-ghost-active-hover': roles.fieldDeep,
      '--dsw-alias-button-ghost-active-border': roles.textMute,
      '--dsw-alias-button-contrast-fill': roles.frame,
      '--dsw-alias-button-elevated-fill': roles.fieldHi,
      '--dsw-alias-button-floating-fill': roles.fieldHi,
      '--dsw-alias-button-floating-hover': roles.fieldLow,
      '--dsw-alias-button-info-fill': roles.info,
      '--dsw-alias-button-info-hover': roles.info,
      '--dsw-alias-button-tool-bar-fill': roles.borderStrong,
      '--dsw-alias-button-tool-bar-fill-invisible': roles.borderFaint,
      '--dsw-alias-button-tool-bar-hover': roles.borderStrong,

      /* ---- interaction ---- */
      '--dsw-alias-interactive-bg-hover': roles.hover,
      '--dsw-alias-interactive-bg-active': roles.hoverStrong,
      '--dsw-alias-interactive-bg-hover-accent': roles.errorWash,
      '--dsw-alias-interactive-bg-hover-danger': roles.errorWash,
      '--dsw-alias-interactive-bg-hover-solid': roles.fieldLow,

      /* ---- cards ---- */
      '--dsw-alias-card-fill': roles.fieldHi,
      '--dsw-alias-card-fill-hover': roles.fieldLow,
      '--dsw-alias-card-tile-fill': roles.fieldHi,

      /* ---- status ---- */
      '--dsw-alias-state-error-primary': roles.error,
      '--dsw-alias-state-error-secondary': roles.error,
      '--dsw-alias-state-success-primary': roles.success,
      '--dsw-alias-state-success-secondary': roles.success,
      '--dsw-alias-state-success-tertiary': roles.success,
      '--dsw-alias-state-warn-primary': roles.warn,
      '--dsw-alias-state-warn-secondary': roles.warn,
      '--dsw-alias-state-warn-label': roles.warn,
      '--dsw-alias-state-warn-tertiary': roles.warn,
      '--dsw-alias-state-idle-primary': roles.textMute,
      '--dsw-alias-state-done-primary': roles.teal,
      '--dsw-alias-state-business-primary': roles.gold,
      '--dsw-alias-state-business-tertiary': roles.gold,

      /* ---- markdown ---- */
      '--dsw-alias-markdown-code-block': roles.code,
      '--dsw-alias-markdown-code-block-banner': roles.codeBanner,
      '--dsw-alias-markdown-inline-code': roles.fieldLow,
      '--dsw-alias-markdown-placeholder': roles.fieldLow,
      '--dsw-alias-markdown-tag': roles.fieldLow,
      '--dsw-alias-markdown-citation': roles.fieldDeep,
      '--dsw-alias-markdown-code-segment-selected': roles.codeBanner,
      '--dsw-alias-markdown-code-segment-unselected': roles.code,

      /* ---- scrollbars ---- */
      '--dsw-alias-scrollbar-bg-l1': roles.scroll,
      '--dsw-alias-scrollbar-bg-l2': roles.scrollDeep,
      '--dsw-alias-scrollbar-hover-l1': roles.scrollHover,
      '--dsw-alias-scrollbar-hover-l2': roles.scrollHoverDeep,

      /* ---- floating surfaces ---- */
      '--dsw-alias-tooltip-bg': roles.code,
      '--dsw-alias-tooltip-label': roles.field,
      '--dsw-alias-tooltip-key-bg': roles.borderStrong,
      '--dsw-alias-toast-bg': roles.code,
      '--dsw-alias-toast-label': roles.field,
      '--dsw-alias-toast-action': roles.info,
      '--dsw-alias-hovercard-bg': roles.fieldHi,
      '--dsw-alias-hovercard-label-primary': roles.text,
      '--dsw-alias-hovercard-label-secondary': roles.textSoft,
      '--dsw-alias-hovercard-label-tertiary': roles.textMute,
      '--dsw-alias-hovercard-state-done': roles.teal,
      '--dsw-alias-hovercard-state-error': roles.error,

      /* ---- menus and inputs ---- */
      '--dsw-alias-menu-surface-fill': roles.menu,
      '--dsw-alias-menu-group-header-fill': roles.menu,
      '--dsw-specific-menu': roles.menu,
      '--dsw-specific-selector': roles.fieldLow,
      '--dsw-specific-tip': roles.fieldLow,
      '--dsw-specific-input-major': roles.fieldHi,
      '--dsw-specific-login-input': roles.field,
      '--dsw-specific-file-upload-track': roles.hover,

      /* ---- the frame ---- */
      '--dsw-specific-sidebar-fill': roles.frame,
      '--dsw-specific-sidebar-nav-item-active': roles.frameActive,
      '--dsw-specific-sidebar-nav-item-active-accent': roles.error,
      '--dsw-specific-sidebar-right-flash': roles.fieldHi,

      /* ---- charts ---- */
      '--dsw-alias-chart-messages': roles.info,
      '--dsw-alias-chart-system': roles.textMute,
      '--dsw-alias-chart-tools': roles.teal,

      /* ---- json tree ---- */
      '--dsw-alias-json-tree-hover': roles.hover,
      '--dsw-alias-json-tree-icon': roles.textMute,
      '--dsw-alias-json-tree-keyword': roles.info,
      '--dsw-alias-json-tree-number': roles.gold,
      '--dsw-alias-json-tree-property': roles.success,
      '--dsw-alias-json-tree-punctuation': roles.textSoft,
      '--dsw-alias-json-tree-string': roles.error,

      /* ---- illustrations ---- */
      '--dsw-alias-illustration-background': roles.fieldLow,
      '--dsw-alias-illustration-backing': roles.fieldDeep,
      '--dsw-alias-illustration-detail': roles.textMute,
      '--dsw-alias-illustration-surface': roles.fieldLow,
      '--dsw-alias-illustration-inset': roles.fieldDeep,
      '--dsw-alias-illustration-shadow': roles.fieldDeep,

      /* ---- diffs ---- */
      '--dsw-alias-code-diff-added': roles.successWash,
      '--dsw-alias-code-diff-deleted': roles.errorWash,
      '--dsw-alias-file-diff-added-bg': roles.successWash,
      '--dsw-alias-file-diff-added-gutter': roles.successWash,
      '--dsw-alias-file-diff-added-marker': roles.success,
      '--dsw-alias-file-diff-deleted-bg': roles.errorWash,
      '--dsw-alias-file-diff-deleted-gutter': roles.errorWash,
      '--dsw-alias-file-diff-deleted-marker': roles.error,

      /* ---- misc ---- */
      '--dsw-alias-switch-thumb': roles.textMute,
      '--dsw-alias-appearance-selected-fill': roles.fieldLow,
      '--dsw-alias-appearance-selected-border': roles.frame,
      '--dsw-specific-bubble': roles.fieldLow,
      '--dsw-specific-bubble-highlight': roles.fieldHi,
      '--dsw-specific-guide-hero': roles.frame,
      '--dsw-alias-turn-trigger-bg': roles.hover,
      '--dsw-alias-turn-trigger-bg-hover': roles.hoverStrong,
    })

    return { buildTokens }
  },
})
