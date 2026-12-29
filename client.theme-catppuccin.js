/**
 * Theme: catppuccin.
 *
 * Catppuccin's Latte and Mocha flavours, taken from the official palette.
 * Latte is the eye-friendly light half — a cool grey-white field instead of
 * pure white, pastel accents instead of fluorescents — and Mocha is its dark
 * counterpart. The frame is the flavour's darkest tone, so the sidebar reads
 * as a solid block against the field in both palettes.
 *
 * Roles that are not Catppuccin colours are marked; everything else is the
 * official hex.
 */
window.__ModuleLoader__.load({
  id: 'dsh-contrast-theme',
  chunk: 'client.theme-catppuccin.js',
  deps: ['./client.palette.js', './client.roles.js', './client.frame.js'],
  factory(require) {
    const { pair, both } = require('./client.palette.js')
    const { buildTokens } = require('./client.roles.js')
    const frame = require('./client.frame.js')

    /* Latte */
    const LATTE = {
      base: '#eff1f5', mantle: '#e6e9ef', crust: '#dce0e8', surface0: '#ccd0da',
      surface1: '#bcc0cc', surface2: '#acb0be', overlay0: '#9ca0b0',
      text: '#4c4f69', subtext1: '#5c5f77', subtext0: '#6c6f85',
      blue: '#1e66f5', lavender: '#7287fd', sapphire: '#209fb5', teal: '#179299',
      green: '#40a02b', yellow: '#df8e1d', peach: '#fe640b', red: '#d20f39',
      maroon: '#e64553', pink: '#ea76cb', mauve: '#8839ef',
    }

    /* Mocha */
    const MOCHA = {
      base: '#1e1e2e', mantle: '#181825', crust: '#11111b', surface0: '#313244',
      surface1: '#45475a', surface2: '#585b70', overlay0: '#6c7086',
      text: '#cdd6f4', subtext1: '#bac2de', subtext0: '#a6adc8',
      blue: '#89b4fa', lavender: '#b4befe', sapphire: '#74c7ec', teal: '#94e2d5',
      green: '#a6e3a1', yellow: '#f9e2af', peach: '#fab387', red: '#f38ba8',
      maroon: '#eba0ac', pink: '#f5c2e7', mauve: '#cba6f7',
    }

    /** A translucent wash of one accent, for hover and diff backgrounds. */
    const wash = (hex, alpha) => both('rgba(' + [
      Number.parseInt(hex.slice(1, 3), 16),
      Number.parseInt(hex.slice(3, 5), 16),
      Number.parseInt(hex.slice(5, 7), 16),
    ].join(', ') + ', ' + alpha + ')')

    const TOKENS = buildTokens({
      field: pair(LATTE.base, MOCHA.base),
      fieldHi: pair(LATTE.mantle, MOCHA.mantle),
      fieldLow: pair(LATTE.crust, MOCHA.surface0),
      fieldDeep: pair(LATTE.surface0, MOCHA.surface1),
      frame: pair(LATTE.text, MOCHA.crust),
      frameDeep: pair(LATTE.subtext0, MOCHA.crust),
      text: pair(LATTE.text, MOCHA.text),
      textSoft: pair(LATTE.subtext1, MOCHA.subtext1),
      textMute: pair(LATTE.subtext0, MOCHA.subtext0),
      textFaint: pair(LATTE.overlay0, MOCHA.overlay0),
      brand: pair(LATTE.mauve, MOCHA.mauve),
      info: pair(LATTE.blue, MOCHA.blue),
      gold: pair(LATTE.yellow, MOCHA.yellow),
      teal: pair(LATTE.teal, MOCHA.teal),
      error: pair(LATTE.red, MOCHA.red),
      warn: pair(LATTE.peach, MOCHA.peach),
      success: pair(LATTE.green, MOCHA.green),
      code: pair(LATTE.surface0, MOCHA.surface0),
      codeBanner: pair(LATTE.surface1, MOCHA.surface1),
      menu: pair('rgba(236, 239, 244, 0.96)', 'rgba(24, 24, 37, 0.94)'),
      border: pair('rgba(76, 79, 105, 0.16)', 'rgba(205, 214, 244, 0.14)'),
      borderFaint: pair('rgba(76, 79, 105, 0.09)', 'rgba(205, 214, 244, 0.08)'),
      borderStrong: pair('rgba(76, 79, 105, 0.24)', 'rgba(205, 214, 244, 0.22)'),
      hover: pair('rgba(76, 79, 105, 0.08)', 'rgba(205, 214, 244, 0.08)'),
      hoverStrong: pair('rgba(76, 79, 105, 0.14)', 'rgba(205, 214, 244, 0.16)'),
      selection: pair(wash(LATTE.yellow, 0.32).light, wash(MOCHA.yellow, 0.28).dark),
      skeleton: pair('rgba(76, 79, 105, 0.06)', 'rgba(205, 214, 244, 0.06)'),
      maskDrop: pair('rgba(239, 241, 245, 0.78)', 'rgba(17, 17, 27, 0.78)'),
      scroll: pair(LATTE.surface1, MOCHA.surface1),
      scrollDeep: pair(LATTE.surface2, MOCHA.surface2),
      scrollHover: pair(LATTE.overlay0, MOCHA.overlay0),
      scrollHoverDeep: pair(LATTE.subtext0, MOCHA.subtext0),
      successWash: pair(wash(LATTE.green, 0.14).light, wash(MOCHA.green, 0.16).dark),
      errorWash: pair(wash(LATTE.red, 0.12).light, wash(MOCHA.red, 0.16).dark),
      frameActive: pair('rgba(239, 241, 245, 0.14)', 'rgba(205, 214, 244, 0.10)'),
    })

    /** Ink on the frame: Latte's own light tones, so the frame stays in-family. */
    const INK = {
      base: LATTE.base, soft: LATTE.mantle, mute: LATTE.surface1, faint: LATTE.overlay0,
      dark: LATTE.text, link: MOCHA.blue, solid: LATTE.surface2,
      scroll: LATTE.surface2, scrollDeep: LATTE.surface1,
      scrollHover: LATTE.overlay0, scrollHoverDeep: LATTE.subtext0,
      card: LATTE.surface2, menu: 'rgba(68, 71, 90, 0.94)',
      creamLight: [
        '--dsw-alias-label-primary: ' + LATTE.text,
        '--dsw-alias-label-secondary: ' + LATTE.subtext1,
        '--dsw-alias-label-tertiary: ' + LATTE.subtext0,
        '--dsw-alias-label-caption: ' + LATTE.subtext0,
        '--dsw-alias-label-dimmed: ' + LATTE.overlay0,
        '--dsw-alias-brand-primary: ' + LATTE.text,
        '--dsw-alias-brand-text: ' + LATTE.text,
        '--dsw-alias-link: ' + LATTE.blue,
        '--dsw-alias-border-l1: rgba(76, 79, 105, 0.09)',
        '--dsw-alias-border-l2: rgba(76, 79, 105, 0.16)',
        '--dsw-alias-border-l3: rgba(76, 79, 105, 0.24)',
        '--dsw-alias-border-l4: rgba(76, 79, 105, 0.24)',
        '--dsw-alias-interactive-bg-hover: rgba(76, 79, 105, 0.08)',
        '--dsw-alias-interactive-bg-active: rgba(76, 79, 105, 0.14)',
        '--dsw-alias-interactive-bg-hover-solid: ' + LATTE.crust,
        '--dsw-alias-scrollbar-bg-l1: ' + LATTE.surface1,
        '--dsw-alias-scrollbar-bg-l2: ' + LATTE.surface2,
        '--dsw-alias-scrollbar-hover-l1: ' + LATTE.overlay0,
        '--dsw-alias-scrollbar-hover-l2: ' + LATTE.subtext0,
      ].join(';'),
      creamDark: [
        '--dsw-alias-label-primary: ' + MOCHA.text,
        '--dsw-alias-label-secondary: ' + MOCHA.subtext1,
        '--dsw-alias-label-tertiary: ' + MOCHA.subtext0,
        '--dsw-alias-label-caption: ' + MOCHA.subtext0,
        '--dsw-alias-label-dimmed: ' + MOCHA.overlay0,
        '--dsw-alias-brand-primary: ' + MOCHA.text,
        '--dsw-alias-brand-text: ' + MOCHA.text,
        '--dsw-alias-link: ' + MOCHA.blue,
        '--dsw-alias-border-l1: rgba(205, 214, 244, 0.08)',
        '--dsw-alias-border-l2: rgba(205, 214, 244, 0.14)',
        '--dsw-alias-border-l3: rgba(205, 214, 244, 0.22)',
        '--dsw-alias-border-l4: rgba(205, 214, 244, 0.22)',
        '--dsw-alias-interactive-bg-hover: rgba(205, 214, 244, 0.08)',
        '--dsw-alias-interactive-bg-active: rgba(205, 214, 244, 0.16)',
        '--dsw-alias-interactive-bg-hover-solid: ' + MOCHA.surface0,
        '--dsw-alias-scrollbar-bg-l1: ' + MOCHA.surface1,
        '--dsw-alias-scrollbar-bg-l2: ' + MOCHA.surface2,
        '--dsw-alias-scrollbar-hover-l1: ' + MOCHA.overlay0,
        '--dsw-alias-scrollbar-hover-l2: ' + MOCHA.subtext0,
      ].join(';'),
    }

    const ACCENTS = { minimize: LATTE.green, maximize: LATTE.yellow, close: LATTE.red }

    /* Code panels follow the palette here, but the base `:root` keeps the
     * light ink for `--shiki-foreground`, so each half needs its own. */
    const CODE_INK = frame.codeBlockInk({
      light: { surface: 'light', ink: { base: LATTE.text, soft: LATTE.subtext1, mute: LATTE.subtext0 } },
      dark: { surface: 'dark', ink: { base: MOCHA.text, soft: MOCHA.subtext1, mute: MOCHA.subtext0 } },
    })

    return {
      id: 'catppuccin',
      label: 'Catppuccin',
      tokens: TOKENS,
      style: frame.frameStyle({ ink: INK, accents: ACCENTS, mark: LATTE.mauve, activity: LATTE.teal }) + '\n' + CODE_INK,
      mount: frame.mountCaptions(ACCENTS),
    }
  },
})
