/**
 * Shared machinery for themes that paint a dark frame around a soft field.
 *
 * Every theme in this shape needs the same three things, and they are all
 * palette-dependent but logic-identical:
 *
 *   1. the ink tokens re-declared on the dark subtree, so the wordmark, the
 *      footer and the shell's shadow-DOM caption menu stay legible;
 *   2. a stylesheet that scopes those tokens and colours the window buttons;
 *   3. the window buttons themselves, drawn in the page.
 *
 * Keeping them here means a new theme is a palette plus three lines, and the
 * hard-won details (the shadow boundary, the probe, the 46px caption cells)
 * exist once.
 *
 * ## Why the ink must be scoped
 *
 * A single global text token cannot serve both surfaces: a dark ink is right
 * on the soft field and wrong on the dark frame. Custom properties inherit
 * through the shadow boundary, so declaring the light ink on the subtree is
 * enough — the shell's own `var(--dsw-alias-label-secondary)` picks it up
 * without naming a single hashed class.
 *
 * ## Why the window buttons are drawn in the page
 *
 * Windows exposes a single `symbolColor` for the whole caption, so the three
 * buttons cannot be coloured through the API. The native glyphs are made
 * transparent and these sit in their place. The cell geometry is measured at
 * 125% scaling: three 46 CSS px cells, centres 23 / 69 / 115 px from the right
 * edge, vertical centre 20 px. Re-measure if the DPI or the title-bar height
 * changes.
 */
window.__ModuleLoader__.load({
  id: 'dsh-contrast-theme',
  chunk: 'client.frame.js',
  factory() {
    /** The three window buttons, in left-to-right order. */
    const GLYPHS = [
      { name: 'minimise', body: '<path d="M0.5 5.5h9" />' },
      { name: 'maximise', body: '<rect x="0.5" y="0.5" width="9" height="9" rx="0.5" fill="none" />' },
      { name: 'close', body: '<path d="M0.5 0.5l9 9M9.5 0.5l-9 9" />' },
    ]

    /**
     * Ink tokens for a dark block.
     * @param ink - `{ base, soft, mute, faint }` light values, plus `dark` for
     *   the one token whose background is the ink itself.
     * @returns the declaration text for the dark subtree.
     */
    const inkTokens = (ink) => [
      '--dsw-alias-label-primary: ' + ink.base,
      '--dsw-alias-label-secondary: ' + ink.soft,
      '--dsw-alias-label-tertiary: ' + ink.mute,
      '--dsw-alias-label-caption: ' + ink.mute,
      '--dsw-alias-label-dimmed: ' + ink.faint,
      /* the version chip paints its own background with the primary ink, so
       * its text needs the dark ink back */
      '--dsw-alias-label-primary-inverted: ' + ink.dark,
      '--dsw-alias-label-primary-dimmed: ' + ink.soft,
      '--dsw-alias-label-deep-diving: ' + ink.soft,
      '--dsw-alias-brand-primary: ' + ink.base,
      '--dsw-alias-brand-text: ' + ink.base,
      '--dsw-alias-link: ' + ink.link,
      '--dsw-alias-border-l1: rgba(242, 235, 225, 0.08)',
      '--dsw-alias-border-l2: rgba(242, 235, 225, 0.14)',
      '--dsw-alias-border-l3: rgba(242, 235, 225, 0.18)',
      '--dsw-alias-border-l4: rgba(242, 235, 225, 0.24)',
      '--dsw-alias-border-selected: ' + ink.mute,
      '--dsw-alias-interactive-bg-hover: rgba(242, 235, 225, 0.10)',
      '--dsw-alias-interactive-bg-active: rgba(242, 235, 225, 0.18)',
      '--dsw-alias-interactive-bg-hover-solid: ' + ink.solid,
      '--dsw-alias-button-ghost-active-fill: rgba(242, 235, 225, 0.14)',
      '--dsw-alias-button-ghost-active-hover: rgba(242, 235, 225, 0.20)',
      '--dsw-alias-button-ghost-active-border: rgba(242, 235, 225, 0.30)',
      '--dsw-alias-scrollbar-bg-l1: ' + ink.scroll,
      '--dsw-alias-scrollbar-bg-l2: ' + ink.scrollDeep,
      '--dsw-alias-scrollbar-hover-l1: ' + ink.scrollHover,
      '--dsw-alias-scrollbar-hover-l2: ' + ink.scrollHoverDeep,
      '--dsw-alias-card-fill: ' + ink.card,
      '--dsw-alias-card-fill-hover: ' + ink.solid,
      '--dsw-alias-hovercard-bg: ' + ink.card,
      '--dsw-alias-hovercard-label-primary: ' + ink.base,
      '--dsw-alias-hovercard-label-secondary: ' + ink.soft,
      '--dsw-alias-hovercard-label-tertiary: ' + ink.mute,
      '--dsw-alias-menu-surface-fill: ' + ink.menu,
      '--dsw-specific-menu: ' + ink.menu,
      '--dsw-specific-tip: ' + ink.card,
    ].join(';')

    /**
     * The stylesheet for a dark-frame theme.
     * @param options - `{ ink, accents, mark, activity }`.
     * @returns the CSS text.
     */
    const frameStyle = ({ ink, accents, mark, activity }) => {
      const declarations = inkTokens(ink)
      return [
        /* 1. the dark column: sidebar, wordmark, footer, menus opened from it */
        '[class*="sidebarCol"] { ' + declarations + '; }',
        /* 2. light-filled controls inside it keep dark ink. Both palettes get
         *    their own block: the control follows the theme, so a single
         *    declaration would leave light text on a light fill in one of
         *    them. */
        '[class*="sidebarCol"] [class*="newSession"] { ' + ink.creamLight + '; }',
        'html[data-ds-dark-theme] [class*="sidebarCol"] [class*="newSession"] { ' + ink.creamDark + '; }',
        /* 3. the shell's caption menu lives in an open shadow root on body */
        '[data-windows-menu] { ' + declarations + '; }',
        /* 4. the shell samples this hidden probe to colour the native caption
         *    symbols. Both channels go transparent so the native caption paints
         *    nothing and the coloured glyphs below are the only ones. */
        '[style*="--dsw-specific-sidebar-fill"] {',
        '  background-color: transparent !important;',
        '  color: transparent !important;',
        '}',
        /* 5. the wordmark rides the text ink; the mark takes one warm accent */
        '[class*="sidebarCol"] [class*="brandMark"] { color: ' + mark + '; }',
        /* 6. the session panel toggle carries the running-work island */
        '[data-session-panel-toggle][data-running] { color: ' + activity + ' !important; }',
        /* 7. the three window buttons */
        '[data-contrast-captions] {',
        '  position: fixed; top: 0; right: 0;',
        '  height: var(--dsh-windows-titlebar-height, 40px);',
        '  display: flex; align-items: center;',
        '  z-index: 2147483646; pointer-events: none;',
        '  -webkit-app-region: no-drag;',
        '}',
        '[data-contrast-captions] > span {',
        '  width: 46px; height: 100%; display: grid; place-items: center;',
        '}',
        'html:not([data-windows-titlebar]) [data-contrast-captions],',
        'html[data-fullscreen] [data-contrast-captions] { display: none; }',
      ].join('\n')
    }

    /**
     * Mount the three coloured window buttons.
     * @param accents - `{ minimize, maximize, close }` hex colours.
     * @returns a disposer.
     */
    const mountCaptions = (accents) => () => {
      if (document.body === null) return () => {}
      const host = document.createElement('div')
      host.setAttribute('data-contrast-captions', '')
      host.setAttribute('aria-hidden', 'true')
      const colors = { minimise: accents.minimize, maximise: accents.maximize, close: accents.close }
      for (const glyph of GLYPHS) {
        const cell = document.createElement('span')
        cell.setAttribute('data-caption', glyph.name)
        cell.innerHTML = '<svg width="10" height="10" viewBox="0 0 10 10" fill="none" '
          + 'stroke="' + colors[glyph.name] + '" stroke-width="1" stroke-linecap="round">'
          + glyph.body + '</svg>'
        host.append(cell)
      }
      document.body.append(host)
      return () => { host.remove() }
    }

    /** Syntax colours for a pale code panel; mirrors the base `--shiki-*` sheet. */
    const SYNTAX_ON_LIGHT = {
      constant: '#1c7ed6', string: '#2f9e44', comment: '#868e96', keyword: '#d6336c',
      parameter: '#e8590c', function: '#6741d9', stringExpression: '#2b8a3e',
      punctuation: '#495057', link: '#1971c2',
    }

    /** Syntax colours for a slate code panel; the base sheet's dark half. */
    const SYNTAX_ON_DARK = {
      constant: '#4dabf7', string: '#69db7c', comment: '#adb5bd', keyword: '#faa2c1',
      parameter: '#ffa94d', function: '#b197fc', stringExpression: '#8ce99a',
      punctuation: '#ced4da', link: '#74c0fc',
    }

    /**
     * One code-block ink rule.
     * @param selector - where the ink applies.
     * @param surface - `'light'` or `'dark'`, which syntax palette to use.
     * @param ink - `{ base, soft, mute }` text colours for that panel.
     * @returns the rule text.
     */
    const codeBlockRule = (selector, surface, ink) => {
      const syntax = surface === 'dark' ? SYNTAX_ON_DARK : SYNTAX_ON_LIGHT
      return [
        selector + ' {',
        '  --dsw-alias-label-primary: ' + ink.base + ';',
        '  --dsw-alias-label-secondary: ' + ink.soft + ';',
        '  --dsw-alias-label-tertiary: ' + ink.mute + ';',
        '  --dsw-alias-label-caption: ' + ink.mute + ';',
        '  --dsw-alias-label-dimmed: ' + ink.mute + ';',
        '  --shiki-foreground: ' + ink.base + ';',
        '  --shiki-token-constant: ' + syntax.constant + ';',
        '  --shiki-token-string: ' + syntax.string + ';',
        '  --shiki-token-comment: ' + syntax.comment + ';',
        '  --shiki-token-keyword: ' + syntax.keyword + ';',
        '  --shiki-token-parameter: ' + syntax.parameter + ';',
        '  --shiki-token-function: ' + syntax.function + ';',
        '  --shiki-token-string-expression: ' + syntax.stringExpression + ';',
        '  --shiki-token-punctuation: ' + syntax.punctuation + ';',
        '  --shiki-token-link: ' + syntax.link + ';',
        '}',
      ].join('\n')
    }

    /**
     * Ink for the code block subtree, one rule per palette.
     *
     * The base sheet declares `--shiki-foreground: var(--dsw-alias-label-primary)`
     * on `:root` only, so it keeps the light palette's ink whatever the body
     * selects: code text stays dark even on a slate panel. A theme whose code
     * block does not follow the base palette has to re-declare the ink (and the
     * syntax colours) on the block itself. `md-code-block` is the stable,
     * un-hashed class the markdown code block always carries.
     * @param surfaces - per-palette panel kind and ink: `{ light, dark }`,
     *   each `{ surface: 'light' | 'dark', ink: { base, soft, mute } }`.
     * @returns the two rules.
     */
    /**
     * The code surfaces a theme paints: the markdown fence (`md-code-block` is
     * the un-hashed class the fence always carries) and the tool blocks. Each
     * tool block shares the same code-panel tokens (`background:
     * --dsw-alias-markdown-code-block`, `color: --dsw-alias-label-primary`) and
     * exposes a stable data attribute on its root.
     *
     *   `[data-diff]` / `[data-read]` — file diff and file read cards
     *   `[data-terminal]`             — the run-command card
     *   `[data-search]` / `[data-web]` — grep and web search cards
     */
    const CODE_SURFACES = [
      '.md-code-block',
      '[data-diff]',
      '[data-read]',
      '[data-terminal]',
      '[data-search]',
      '[data-web]',
    ]

    const codeBlockInk = ({ light, dark }) => [
      codeBlockRule(CODE_SURFACES.join(', '), light.surface, light.ink),
      codeBlockRule(CODE_SURFACES.map((surface) => 'body[data-ds-dark-theme] ' + surface).join(', '), dark.surface, dark.ink),
    ].join('\n')

    return { inkTokens, frameStyle, mountCaptions, codeBlockInk }
  },
})
