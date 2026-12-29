/**
 * Theme: gruvbox.
 *
 * Gruvbox's light and dark variants, taken from the official palette. It is
 * the warm counterweight to Catppuccin: the field is a paper-toned `#fbf1c7`
 * in the light palette and a warm charcoal `#282828` in the dark one, never
 * pure white or pure black, and every accent is desaturated on purpose.
 *
 * The frame is `dark0` in the light palette and `dark0_hard` in the dark one,
 * so the sidebar stays a solid block in both.
 */
window.__ModuleLoader__.load({
  id: 'dsh-contrast-theme',
  chunk: 'client.theme-gruvbox.js',
  deps: ['./client.palette.js', './client.roles.js', './client.frame.js'],
  factory(require) {
    const { pair, both } = require('./client.palette.js')
    const { buildTokens } = require('./client.roles.js')
    const frame = require('./client.frame.js')

    /* Gruvbox Light */
    const LIGHT = {
      bg0: '#fbf1c7', bg1: '#ebdbb2', bg2: '#d5c4a1',
      fg0: '#282828', fg1: '#3c3836', fg2: '#504945', fg3: '#665c54', fg4: '#7c6f64',
      gray: '#928374',
      red: '#9d0006', green: '#79740e', yellow: '#b57614', blue: '#076678',
      purple: '#8f3f71', aqua: '#427b58', orange: '#af3a03',
    }

    /* Gruvbox Dark */
    const DARK = {
      hard: '#1d2021', bg0: '#282828', soft: '#32302f', bg1: '#3c3836', bg2: '#504945',
      fg0: '#fbf1c7', fg1: '#ebdbb2', fg2: '#d5c4a1', fg3: '#bdae93', fg4: '#a89984',
      gray: '#928374',
      red: '#fb4934', green: '#b8bb26', yellow: '#fabd2f', blue: '#83a598',
      purple: '#d3869b', aqua: '#8ec07c', orange: '#fe8019',
    }

    /** A translucent wash of one accent, for hover and diff backgrounds. */
    const wash = (hex, alpha) => both('rgba(' + [
      Number.parseInt(hex.slice(1, 3), 16),
      Number.parseInt(hex.slice(3, 5), 16),
      Number.parseInt(hex.slice(5, 7), 16),
    ].join(', ') + ', ' + alpha + ')')

    const TOKENS = buildTokens({
      field: pair(LIGHT.bg0, DARK.bg0),
      fieldHi: pair(LIGHT.bg0, DARK.soft),
      fieldLow: pair(LIGHT.bg1, DARK.bg1),
      fieldDeep: pair(LIGHT.bg2, DARK.bg2),
      frame: pair(LIGHT.fg0, DARK.hard),
      frameDeep: pair(LIGHT.fg0, DARK.hard),
      text: pair(LIGHT.fg1, DARK.fg1),
      textSoft: pair(LIGHT.fg2, DARK.fg3),
      textMute: pair(LIGHT.fg3, DARK.fg4),
      textFaint: pair(LIGHT.fg4, DARK.gray),
      brand: pair(LIGHT.purple, DARK.purple),
      info: pair(LIGHT.blue, DARK.blue),
      gold: pair(LIGHT.yellow, DARK.yellow),
      teal: pair(LIGHT.aqua, DARK.aqua),
      error: pair(LIGHT.red, DARK.red),
      warn: pair(LIGHT.orange, DARK.orange),
      success: pair(LIGHT.green, DARK.green),
      code: pair(LIGHT.bg1, DARK.bg1),
      codeBanner: pair(LIGHT.bg2, DARK.bg2),
      menu: pair('rgba(251, 241, 199, 0.96)', 'rgba(34, 32, 31, 0.94)'),
      border: pair('rgba(60, 56, 54, 0.18)', 'rgba(235, 219, 178, 0.14)'),
      borderFaint: pair('rgba(60, 56, 54, 0.10)', 'rgba(235, 219, 178, 0.08)'),
      borderStrong: pair('rgba(60, 56, 54, 0.26)', 'rgba(235, 219, 178, 0.22)'),
      hover: pair('rgba(60, 56, 54, 0.08)', 'rgba(235, 219, 178, 0.08)'),
      hoverStrong: pair('rgba(60, 56, 54, 0.15)', 'rgba(235, 219, 178, 0.16)'),
      selection: pair(wash(LIGHT.yellow, 0.34).light, wash(DARK.yellow, 0.28).dark),
      skeleton: pair('rgba(60, 56, 54, 0.06)', 'rgba(235, 219, 178, 0.06)'),
      maskDrop: pair('rgba(251, 241, 199, 0.80)', 'rgba(29, 32, 33, 0.80)'),
      scroll: pair(LIGHT.bg2, DARK.bg2),
      scrollDeep: pair(LIGHT.fg3, DARK.bg2),
      scrollHover: pair(LIGHT.fg4, DARK.fg4),
      scrollHoverDeep: pair(LIGHT.gray, DARK.fg3),
      successWash: pair(wash(LIGHT.green, 0.16).light, wash(DARK.green, 0.16).dark),
      errorWash: pair(wash(LIGHT.red, 0.12).light, wash(DARK.red, 0.16).dark),
      frameActive: pair('rgba(251, 241, 199, 0.14)', 'rgba(235, 219, 178, 0.10)'),
    })

    /** Ink on the frame: both palettes put a dark frame under light text. */
    const INK = {
      base: DARK.fg1, soft: DARK.fg3, mute: DARK.fg4, faint: DARK.gray,
      dark: LIGHT.fg0, link: DARK.blue, solid: DARK.bg1,
      scroll: DARK.bg2, scrollDeep: DARK.bg1,
      scrollHover: DARK.fg4, scrollHoverDeep: DARK.fg3,
      card: DARK.bg1, menu: 'rgba(34, 32, 31, 0.94)',
      creamLight: [
        '--dsw-alias-label-primary: ' + LIGHT.fg1,
        '--dsw-alias-label-secondary: ' + LIGHT.fg2,
        '--dsw-alias-label-tertiary: ' + LIGHT.fg3,
        '--dsw-alias-label-caption: ' + LIGHT.fg3,
        '--dsw-alias-label-dimmed: ' + LIGHT.fg4,
        '--dsw-alias-brand-primary: ' + LIGHT.fg0,
        '--dsw-alias-brand-text: ' + LIGHT.fg0,
        '--dsw-alias-link: ' + LIGHT.blue,
        '--dsw-alias-border-l1: rgba(60, 56, 54, 0.10)',
        '--dsw-alias-border-l2: rgba(60, 56, 54, 0.18)',
        '--dsw-alias-border-l3: rgba(60, 56, 54, 0.26)',
        '--dsw-alias-border-l4: rgba(60, 56, 54, 0.26)',
        '--dsw-alias-interactive-bg-hover: rgba(60, 56, 54, 0.08)',
        '--dsw-alias-interactive-bg-active: rgba(60, 56, 54, 0.15)',
        '--dsw-alias-interactive-bg-hover-solid: ' + LIGHT.bg1,
        '--dsw-alias-scrollbar-bg-l1: ' + LIGHT.bg2,
        '--dsw-alias-scrollbar-bg-l2: ' + LIGHT.fg3,
        '--dsw-alias-scrollbar-hover-l1: ' + LIGHT.fg4,
        '--dsw-alias-scrollbar-hover-l2: ' + LIGHT.gray,
      ].join(';'),
      creamDark: [
        '--dsw-alias-label-primary: ' + DARK.fg1,
        '--dsw-alias-label-secondary: ' + DARK.fg3,
        '--dsw-alias-label-tertiary: ' + DARK.fg4,
        '--dsw-alias-label-caption: ' + DARK.fg4,
        '--dsw-alias-label-dimmed: ' + DARK.gray,
        '--dsw-alias-brand-primary: ' + DARK.fg0,
        '--dsw-alias-brand-text: ' + DARK.fg0,
        '--dsw-alias-link: ' + DARK.blue,
        '--dsw-alias-border-l1: rgba(235, 219, 178, 0.08)',
        '--dsw-alias-border-l2: rgba(235, 219, 178, 0.14)',
        '--dsw-alias-border-l3: rgba(235, 219, 178, 0.22)',
        '--dsw-alias-border-l4: rgba(235, 219, 178, 0.22)',
        '--dsw-alias-interactive-bg-hover: rgba(235, 219, 178, 0.08)',
        '--dsw-alias-interactive-bg-active: rgba(235, 219, 178, 0.16)',
        '--dsw-alias-interactive-bg-hover-solid: ' + DARK.bg1,
        '--dsw-alias-scrollbar-bg-l1: ' + DARK.bg2,
        '--dsw-alias-scrollbar-bg-l2: ' + DARK.bg1,
        '--dsw-alias-scrollbar-hover-l1: ' + DARK.fg4,
        '--dsw-alias-scrollbar-hover-l2: ' + DARK.fg3,
      ].join(';'),
    }

    const ACCENTS = { minimize: LIGHT.green, maximize: LIGHT.yellow, close: LIGHT.red }

    /* Code panels follow the palette here, but the base `:root` keeps the
     * light ink for `--shiki-foreground`, so each half needs its own. */
    const CODE_INK = frame.codeBlockInk({
      light: { surface: 'light', ink: { base: LIGHT.fg1, soft: LIGHT.fg2, mute: LIGHT.fg3 } },
      dark: { surface: 'dark', ink: { base: DARK.fg1, soft: DARK.fg3, mute: DARK.fg4 } },
    })

    return {
      id: 'gruvbox',
      label: 'Gruvbox',
      tokens: TOKENS,
      style: frame.frameStyle({ ink: INK, accents: ACCENTS, mark: LIGHT.purple, activity: LIGHT.aqua }) + '\n' + CODE_INK,
      mount: frame.mountCaptions(ACCENTS),
    }
  },
})
