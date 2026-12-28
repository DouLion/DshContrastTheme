/**
 * DSH Contrast Theme — a keyboard-palette theme layer for DeepSeek Harness.
 *
 * Palette grammar borrowed from a cream / navy / crimson / gold / mint
 * mechanical keyboard, without copying its shapes:
 *   cream    = the field   (conversation surface, stays eye-friendly)
 *   navy     = the frame   (sidebar column, title bar strip, primary buttons)
 *   crimson  = the accent cluster (thin bars and points only, never a field)
 *   gold     = the spacebar (focus rings and selection, only where the user acts)
 *   mint     = the ESC      (success and diff-added, only there)
 *   charcoal = the case     (code blocks, tooltips, toasts, menus)
 *
 * Two places cannot be reached by a global token, because a dark ink is
 * correct on the cream field but wrong on the navy block:
 *   - the sidebar column and its footer / wordmark,
 *   - the Windows caption menu, which the desktop shell renders into an open
 *     shadow root on document.body.
 * Both are fixed by re-declaring the ink tokens on that subtree only: custom
 * properties inherit through the shadow boundary, so the shell's own
 * `var(--dsw-alias-label-secondary)` picks the light value up by itself.
 */
window.__ModuleLoader__.load({
  id: 'dsh-contrast-theme',
  factory() {
    const SOURCE = 'contrast-theme';

    const CREAM = { hi: '#fdf9f3', base: '#f6f0e7', low: '#efe7db', deep: '#e6dccc', darker: '#dacdb8' };
    const NAVY = { hi: '#5a6780', base: '#414d66', deep: '#333d52', darker: '#28303f' };
    const RED = { hi: '#d9604f', base: '#c0392b', deep: '#9e2b20' };
    const GOLD = { hi: '#e9b949', base: '#d9a32e', deep: '#a87a1e' };
    const MINT = { hi: '#6fc49b', base: '#3e8e6e', deep: '#2a5e48' };
    const INK = { base: '#2b2f38', soft: '#5c6472', mute: '#8b9099', faint: '#b4b8be' };
    const DARK = { deep: '#191c21', base: '#1e2127', low: '#252931', mid: '#2c313a', high: '#343a44' };
    const CT = { base: '#f2ebe1', soft: '#c3c6cc', mute: '#8a8f98' };
    /* ink for use on the navy block */
    const ON_NAVY = { hi: '#f7f2ea', base: '#f2ebe1', soft: '#c6cad2', mute: '#9aa3b2', faint: '#7b8494' };

    const pair = (light, dark) => ({ light, dark });
    const both = (v) => ({ light: v, dark: v });

    const TOKENS = {
      '--dsw-alias-bg-base': pair(CREAM.base, DARK.base),
      '--dsw-alias-bg-layer-1': pair(CREAM.hi, DARK.low),
      '--dsw-alias-bg-layer-2': pair(CREAM.low, DARK.mid),
      '--dsw-alias-bg-layer-3': pair(CREAM.deep, DARK.high),
      '--dsw-alias-bg-overlay': pair('#f0e8dc', '#2a2f37'),
      '--dsw-alias-bg-module-platform': pair('#efe7db', '#262b32'),
      '--dsw-alias-bg-multi-select': pair(CREAM.low, '#2e343c'),
      '--dsw-alias-bg-document-preview': pair(CREAM.low, DARK.deep),
      '--dsw-alias-bg-document-selection': pair('rgba(217, 163, 46, 0.32)', 'rgba(233, 185, 73, 0.28)'),
      '--dsw-alias-bg-presentation-stage': pair('#1b1e24', '#0e1013'),
      '--dsw-alias-bg-skeleton': pair('rgba(43, 47, 56, 0.05)', 'rgba(242, 235, 225, 0.06)'),
      '--dsw-alias-bg-mask-1': pair('rgba(24, 20, 18, 0.30)', 'rgba(0, 0, 0, 0.45)'),
      '--dsw-alias-bg-mask-2': pair('rgba(24, 20, 18, 0.14)', 'rgba(0, 0, 0, 0.25)'),
      '--dsw-alias-bg-mask-3': pair('rgba(20, 18, 16, 0.52)', 'rgba(0, 0, 0, 0.60)'),
      '--dsw-alias-bg-mask-drop': pair('rgba(252, 248, 242, 0.75)', 'rgba(25, 28, 33, 0.75)'),
      '--dsw-alias-bg-mask-photo': both('rgba(0, 0, 0, 0.88)'),

      '--dsw-alias-border-l1': pair('rgba(62, 74, 99, 0.08)', 'rgba(242, 235, 225, 0.07)'),
      '--dsw-alias-border-l2': pair('rgba(62, 74, 99, 0.14)', 'rgba(242, 235, 225, 0.12)'),
      '--dsw-alias-border-l2-darkmode-thin': pair('rgba(62, 74, 99, 0.10)', 'rgba(242, 235, 225, 0.10)'),
      '--dsw-alias-border-l3': pair('rgba(62, 74, 99, 0.18)', 'rgba(242, 235, 225, 0.16)'),
      '--dsw-alias-border-l4': pair('rgba(62, 74, 99, 0.24)', 'rgba(242, 235, 225, 0.22)'),
      '--dsw-alias-border-inverted': both('rgba(0, 0, 0, 0)'),
      '--dsw-alias-border-inverted2': both('rgba(0, 0, 0, 0.02)'),
      '--dsw-alias-border-selected': pair(INK.mute, CT.mute),

      '--dsw-alias-brand-primary': pair(NAVY.base, CREAM.hi),
      '--dsw-alias-brand-text': pair(NAVY.base, CREAM.base),
      '--dsw-alias-brand-primary-invert': pair(CREAM.hi, DARK.base),
      '--dsw-alias-brand-primary-new-colorprimary-new-color': pair(NAVY.base, NAVY.hi),

      '--dsw-alias-label-primary': pair(INK.base, CT.base),
      '--dsw-alias-label-secondary': pair(INK.soft, CT.soft),
      '--dsw-alias-label-tertiary': pair(INK.mute, CT.mute),
      '--dsw-alias-label-caption': pair('#9aa0a8', '#7e838c'),
      '--dsw-alias-label-dimmed': pair(INK.faint, '#5a5f68'),
      '--dsw-alias-label-on-color': pair(CREAM.hi, CREAM.hi),
      '--dsw-alias-label-primary-foreground': pair(CREAM.hi, DARK.deep),
      '--dsw-alias-label-primary-inverted': pair(INK.base, CT.base),
      '--dsw-alias-label-primary-bluish': pair(CREAM.hi, '#f7f2ea'),
      '--dsw-alias-label-primary-dimmed': pair('#3a3f4a', '#2b3038'),
      '--dsw-alias-label-shimmer': pair('rgba(255, 255, 255, 0.45)', 'rgba(255, 255, 255, 0.30)'),
      '--dsw-alias-label-deep-diving': pair(NAVY.hi, '#7f8db0'),
      '--dsw-alias-label-deep-diving-shimmer': pair('#8fa0c0', '#a8b6d6'),
      '--dsw-alias-label-document-preview': pair(INK.soft, CT.soft),

      '--dsw-alias-link': pair('#3a5a8c', '#8fb4e0'),

      '--dsw-alias-button-primary-fill': pair(NAVY.base, CREAM.hi),
      '--dsw-alias-button-primary-hover': pair(NAVY.deep, CREAM.base),
      '--dsw-alias-button-primary-dimmed': pair(CREAM.deep, '#3a4048'),
      '--dsw-alias-button-ghost-active-fill': pair('#e4d9c8', '#333942'),
      '--dsw-alias-button-ghost-active-hover': pair('#d8cbb6', '#3d444e'),
      '--dsw-alias-button-ghost-active-border': pair('#9aa0a8', '#5a616c'),
      '--dsw-alias-button-contrast-fill': pair('#4a5568', '#e6dccc'),
      '--dsw-alias-button-elevated-fill': pair(CREAM.hi, DARK.mid),
      '--dsw-alias-button-floating-fill': pair(CREAM.hi, '#2f353d'),
      '--dsw-alias-button-floating-hover': pair('#f0e8dc', '#3a414a'),
      '--dsw-alias-button-info-fill': pair(NAVY.hi, NAVY.hi),
      '--dsw-alias-button-info-hover': pair('#6b7791', '#6b7791'),
      '--dsw-alias-button-tool-bar-fill': pair('rgba(62, 74, 99, 0.55)', 'rgba(60, 66, 76, 0.55)'),
      '--dsw-alias-button-tool-bar-fill-invisible': pair('rgba(30, 32, 38, 0.36)', 'rgba(20, 22, 26, 0.36)'),
      '--dsw-alias-button-tool-bar-hover': pair('rgba(62, 74, 99, 0.65)', 'rgba(70, 76, 86, 0.65)'),

      '--dsw-alias-interactive-bg-hover': pair('rgba(62, 74, 99, 0.08)', 'rgba(242, 235, 225, 0.08)'),
      '--dsw-alias-interactive-bg-active': pair('rgba(62, 74, 99, 0.14)', 'rgba(242, 235, 225, 0.16)'),
      '--dsw-alias-interactive-bg-hover-accent': pair('rgba(192, 57, 43, 0.12)', 'rgba(217, 96, 79, 0.16)'),
      '--dsw-alias-interactive-bg-hover-danger': pair('rgba(192, 57, 43, 0.12)', 'rgba(217, 96, 79, 0.16)'),
      '--dsw-alias-interactive-bg-hover-solid': pair('#e0d4c2', '#333942'),

      '--dsw-alias-card-fill': pair(CREAM.hi, '#262b32'),
      '--dsw-alias-card-fill-hover': pair(CREAM.base, '#2c313a'),
      '--dsw-alias-card-tile-fill': pair('rgba(255, 255, 255, 0.60)', 'rgba(255, 255, 255, 0.05)'),

      '--dsw-alias-state-error-primary': pair(RED.base, RED.hi),
      '--dsw-alias-state-error-secondary': pair(RED.hi, RED.base),
      '--dsw-alias-state-success-primary': pair(MINT.base, MINT.hi),
      '--dsw-alias-state-success-secondary': pair(MINT.hi, MINT.base),
      '--dsw-alias-state-success-tertiary': pair(MINT.deep, '#1e4a38'),
      '--dsw-alias-state-warn-primary': pair(GOLD.base, GOLD.hi),
      '--dsw-alias-state-warn-secondary': pair(GOLD.hi, GOLD.base),
      '--dsw-alias-state-warn-label': pair(GOLD.deep, GOLD.hi),
      '--dsw-alias-state-warn-tertiary': pair('#3a2e12', '#3a2e12'),
      '--dsw-alias-state-idle-primary': pair(INK.mute, '#6b7078'),
      '--dsw-alias-state-done-primary': pair('#7a6bb5', '#a294e0'),
      '--dsw-alias-state-business-primary': pair(GOLD.base, GOLD.hi),
      '--dsw-alias-state-business-tertiary': pair('#5a4a1e', '#4a3d18'),

      '--dsw-alias-markdown-code-block': pair('#2e3033', '#15171a'),
      '--dsw-alias-markdown-code-block-banner': pair('#3a3d42', '#1e2126'),
      '--dsw-alias-markdown-inline-code': pair('#e4d9c8', '#2a2e35'),
      '--dsw-alias-markdown-placeholder': pair(CREAM.low, '#2a2e35'),
      '--dsw-alias-markdown-tag': pair(CREAM.low, '#2c313a'),
      '--dsw-alias-markdown-citation': pair(CREAM.deep, '#333942'),
      '--dsw-alias-markdown-code-segment-selected': pair('#3a3f47', '#22262c'),
      '--dsw-alias-markdown-code-segment-unselected': pair('#2a2c2f', '#1a1d21'),

      '--dsw-alias-scrollbar-bg-l1': pair('#c9bfae', '#4a505a'),
      '--dsw-alias-scrollbar-bg-l2': pair('#b4a894', '#3d434c'),
      '--dsw-alias-scrollbar-hover-l1': pair('#a89c88', '#5a616c'),
      '--dsw-alias-scrollbar-hover-l2': pair('#948874', '#6b727d'),

      '--dsw-alias-tooltip-bg': both('#2e3033'),
      '--dsw-alias-tooltip-label': both(CT.base),
      '--dsw-alias-tooltip-key-bg': both('rgba(242, 235, 225, 0.18)'),
      '--dsw-alias-toast-bg': both('#33383f'),
      '--dsw-alias-toast-label': both(CT.base),
      '--dsw-alias-toast-action': both('#8fb4e0'),
      '--dsw-alias-hovercard-bg': pair(CREAM.hi, '#2a2f37'),
      '--dsw-alias-hovercard-label-primary': pair(INK.base, CT.base),
      '--dsw-alias-hovercard-label-secondary': pair(INK.soft, CT.soft),
      '--dsw-alias-hovercard-label-tertiary': pair(INK.mute, CT.mute),
      '--dsw-alias-hovercard-state-done': pair('#7a6bb5', '#a294e0'),
      '--dsw-alias-hovercard-state-error': pair(RED.base, RED.hi),

      '--dsw-alias-menu-surface-fill': pair('rgba(251, 247, 241, 0.96)', 'rgba(42, 47, 55, 0.94)'),
      '--dsw-alias-menu-group-header-fill': pair('rgba(246, 240, 231, 0.96)', 'rgba(37, 41, 49, 0.94)'),
      '--dsw-specific-menu': pair('rgba(251, 247, 241, 0.96)', 'rgba(48, 53, 62, 0.94)'),
      '--dsw-specific-selector': pair(CREAM.low, '#333942'),
      '--dsw-specific-tip': pair(CREAM.low, '#2c313a'),
      '--dsw-specific-input-major': pair(CREAM.hi, '#1b1e24'),
      '--dsw-specific-login-input': pair(CREAM.base, '#191c21'),
      '--dsw-specific-file-upload-track': pair('rgba(62, 74, 99, 0.08)', 'rgba(242, 235, 225, 0.08)'),

      /* the navy modifier block */
      '--dsw-specific-sidebar-fill': pair(NAVY.deep, '#191c21'),
      '--dsw-specific-sidebar-nav-item-active': pair('rgba(252, 248, 242, 0.14)', 'rgba(242, 235, 225, 0.10)'),
      '--dsw-specific-sidebar-nav-item-active-accent': pair(RED.base, RED.hi),
      '--dsw-specific-sidebar-right-flash': pair(CREAM.hi, '#3a414a'),

      '--dsw-alias-chart-messages': pair(NAVY.hi, '#8fa0c0'),
      '--dsw-alias-chart-system': pair(INK.mute, '#7e838c'),
      '--dsw-alias-chart-tools': pair('#8a7bc0', '#a294e0'),

      '--dsw-alias-json-tree-hover': pair('rgba(62, 74, 99, 0.05)', 'rgba(242, 235, 225, 0.05)'),
      '--dsw-alias-json-tree-icon': pair(INK.mute, '#8a8f98'),
      '--dsw-alias-json-tree-keyword': pair('#3a5a8c', '#9cc0f0'),
      '--dsw-alias-json-tree-number': pair(GOLD.deep, '#e9c46a'),
      '--dsw-alias-json-tree-property': pair('#2f6e5a', '#6fc49b'),
      '--dsw-alias-json-tree-punctuation': pair(INK.soft, '#c3c6cc'),
      '--dsw-alias-json-tree-string': pair('#b03a2e', '#e08a7e'),

      '--dsw-alias-illustration-background': pair(CREAM.low, '#262b32'),
      '--dsw-alias-illustration-backing': pair(CREAM.deep, '#333942'),
      '--dsw-alias-illustration-detail': pair(INK.mute, '#6b727d'),
      '--dsw-alias-illustration-surface': pair(CREAM.darker, '#3d444e'),
      '--dsw-alias-illustration-inset': pair(CREAM.deep, '#2c313a'),
      '--dsw-alias-illustration-shadow': pair(CREAM.deep, '#1e2127'),

      '--dsw-alias-code-diff-added': pair('rgba(62, 142, 110, 0.12)', 'rgba(111, 196, 155, 0.14)'),
      '--dsw-alias-code-diff-deleted': pair('rgba(192, 57, 43, 0.10)', 'rgba(217, 96, 79, 0.14)'),
      '--dsw-alias-file-diff-added-bg': pair('#e8f2ec', '#1d2a24'),
      '--dsw-alias-file-diff-added-gutter': pair('#d6e8de', '#16211c'),
      '--dsw-alias-file-diff-added-marker': pair(MINT.base, MINT.hi),
      '--dsw-alias-file-diff-deleted-bg': pair('#f7e9e6', '#2c1f1d'),
      '--dsw-alias-file-diff-deleted-gutter': pair('#efd8d3', '#221715'),
      '--dsw-alias-file-diff-deleted-marker': pair(RED.base, RED.hi),

      '--dsw-alias-switch-thumb': pair('#a8aeb8', '#6b727d'),
      '--dsw-alias-appearance-selected-fill': pair('#dce1ea', '#333942'),
      '--dsw-alias-appearance-selected-border': pair(NAVY.base, '#5a616c'),
      '--dsw-specific-bubble': pair(CREAM.low, '#2b3038'),
      '--dsw-specific-bubble-highlight': pair(CREAM.base, '#343a44'),
      '--dsw-specific-guide-hero': pair(INK.base, '#2b3038'),

      '--dsw-alias-turn-trigger-bg': pair('rgba(62, 74, 99, 0.10)', 'rgba(242, 235, 225, 0.10)'),
      '--dsw-alias-turn-trigger-bg-hover': pair('rgba(62, 74, 99, 0.16)', 'rgba(242, 235, 225, 0.18)'),
    };

    /* Ink for the navy block. Declared on the subtree, so every token-driven
     * colour inside it (wordmark, footer, section headers, hover fills) picks
     * the light value up without naming a single hashed class. */
    const NAVY_INK = [
      '--dsw-alias-label-primary: ' + ON_NAVY.base,
      '--dsw-alias-label-secondary: ' + ON_NAVY.soft,
      '--dsw-alias-label-tertiary: ' + ON_NAVY.mute,
      '--dsw-alias-label-caption: ' + ON_NAVY.mute,
      '--dsw-alias-label-dimmed: ' + ON_NAVY.faint,
      /* the version chip paints its own background with the primary ink, so
       * its text needs the dark ink back */
      '--dsw-alias-label-primary-inverted: ' + INK.base,
      '--dsw-alias-label-primary-dimmed: ' + ON_NAVY.soft,
      '--dsw-alias-label-deep-diving: ' + ON_NAVY.soft,
      '--dsw-alias-brand-primary: ' + ON_NAVY.base,
      '--dsw-alias-brand-text: ' + ON_NAVY.base,
      /* the update chip derives its border, fill and label from this one */
      '--dsw-alias-brand-primary-new-colorprimary-new-color: ' + GOLD.hi,
      '--dsw-alias-link: #a8c4e8',
      '--dsw-alias-border-l1: rgba(242, 235, 225, 0.08)',
      '--dsw-alias-border-l2: rgba(242, 235, 225, 0.14)',
      '--dsw-alias-border-l3: rgba(242, 235, 225, 0.18)',
      '--dsw-alias-border-l4: rgba(242, 235, 225, 0.24)',
      '--dsw-alias-border-selected: ' + ON_NAVY.mute,
      '--dsw-alias-interactive-bg-hover: rgba(242, 235, 225, 0.10)',
      '--dsw-alias-interactive-bg-active: rgba(242, 235, 225, 0.18)',
      '--dsw-alias-interactive-bg-hover-solid: ' + NAVY.base,
      '--dsw-alias-button-ghost-active-fill: rgba(242, 235, 225, 0.14)',
      '--dsw-alias-button-ghost-active-hover: rgba(242, 235, 225, 0.20)',
      '--dsw-alias-button-ghost-active-border: rgba(242, 235, 225, 0.30)',
      '--dsw-alias-scrollbar-bg-l1: #5a6478',
      '--dsw-alias-scrollbar-bg-l2: #4a5468',
      '--dsw-alias-scrollbar-hover-l1: #6b7688',
      '--dsw-alias-scrollbar-hover-l2: #7b8698',
      '--dsw-alias-card-fill: #3a4459',
      '--dsw-alias-card-fill-hover: ' + NAVY.base,
      '--dsw-alias-hovercard-bg: #2a2f37',
      '--dsw-alias-hovercard-label-primary: ' + ON_NAVY.base,
      '--dsw-alias-hovercard-label-secondary: ' + ON_NAVY.soft,
      '--dsw-alias-hovercard-label-tertiary: ' + ON_NAVY.mute,
      '--dsw-alias-menu-surface-fill: rgba(48, 53, 62, 0.94)',
      '--dsw-specific-menu: rgba(48, 53, 62, 0.94)',
      '--dsw-specific-tip: #2c313a',
    ].join(';');

    /* Cream-filled controls inside the navy column keep dark ink. */
    const CREAM_INK = [
      '--dsw-alias-label-primary: ' + INK.base,
      '--dsw-alias-label-secondary: ' + INK.soft,
      '--dsw-alias-label-tertiary: ' + INK.mute,
      '--dsw-alias-label-caption: ' + INK.mute,
      '--dsw-alias-label-dimmed: ' + INK.faint,
      '--dsw-alias-brand-primary: ' + NAVY.base,
      '--dsw-alias-brand-text: ' + NAVY.base,
      '--dsw-alias-link: #3a5a8c',
      '--dsw-alias-border-l1: rgba(62, 74, 99, 0.08)',
      '--dsw-alias-border-l2: rgba(62, 74, 99, 0.14)',
      '--dsw-alias-border-l3: rgba(62, 74, 99, 0.18)',
      '--dsw-alias-border-l4: rgba(62, 74, 99, 0.24)',
      '--dsw-alias-interactive-bg-hover: rgba(62, 74, 99, 0.08)',
      '--dsw-alias-interactive-bg-active: rgba(62, 74, 99, 0.14)',
      '--dsw-alias-interactive-bg-hover-solid: #e0d4c2',
      '--dsw-alias-scrollbar-bg-l1: #c9bfae',
      '--dsw-alias-scrollbar-bg-l2: #b4a894',
      '--dsw-alias-scrollbar-hover-l1: #a89c88',
      '--dsw-alias-scrollbar-hover-l2: #948874',
    ].join(';');

    const SKIN_CSS = [
      /* 1. the navy column: sidebar, wordmark, footer, menus opened from it */
      '[class*="sidebarCol"] { ' + NAVY_INK + '; }',
      /* 2. cream-filled controls inside it keep dark ink */
      '[class*="sidebarCol"] [class*="newSession"] { ' + CREAM_INK + '; }',
      /* 3. the Windows caption menu lives in an open shadow root on body;
       *    custom properties inherit across the shadow boundary */
      '[data-windows-menu] { ' + NAVY_INK + '; }',
      /* 4. the shell samples this hidden probe to colour the native caption
       *    symbols; the probe carries the sidebar fill in its inline style.
       *    Both channels go fully transparent so the native caption paints
       *    nothing: the strip keeps the web content's own navy, and the three
       *    coloured glyphs below are drawn in the page instead. */
      '[style*="--dsw-specific-sidebar-fill"] {',
      '  background-color: transparent !important;',
      '  color: transparent !important;',
      '}',
      /* 5. the wordmark rides the text ink, so give the mark the one warm accent */
      '[class*="sidebarCol"] [class*="brandMark"] { color: ' + GOLD.hi + '; }',
      /* 6. the session panel toggle carries the running-work island; the
       *    keyboard's mint marks live work, as it marks the ESC key */
      '[data-session-panel-toggle][data-running] { color: ' + MINT.hi + ' !important; }',
      /* 7. the three window buttons, drawn in the page because Windows offers
       *    one symbol colour for all of them */
      '[data-keyboard-skin-captions] {',
      '  position: fixed; top: 0; right: 0;',
      '  height: var(--dsh-windows-titlebar-height, 40px);',
      '  display: flex; align-items: center;',
      '  z-index: 2147483646; pointer-events: none;',
      '  -webkit-app-region: no-drag;',
      '}',
      '[data-keyboard-skin-captions] > span {',
      '  width: 46px; height: 100%; display: grid; place-items: center;',
      '}',
      'html:not([data-windows-titlebar]) [data-keyboard-skin-captions],',
      'html[data-fullscreen] [data-keyboard-skin-captions] { display: none; }',
    ].join('\n');

    /* The three window buttons, drawn in the page. Windows exposes a single
     * symbol colour for the whole caption, so the native glyphs are made
     * transparent and these sit in their place: mint for minimise, gold for
     * maximise, crimson for close — the keyboard's three accent keys. */
    const CAPTION_GLYPHS = [
      { name: 'minimise', color: MINT.hi, body: '<path d="M0.5 5.5h9" />' },
      { name: 'maximise', color: GOLD.hi, body: '<rect x="0.5" y="0.5" width="9" height="9" rx="0.5" fill="none" />' },
      { name: 'close', color: RED.hi, body: '<path d="M0.5 0.5l9 9M9.5 0.5l-9 9" />' },
    ];

    const mountCaptions = () => {
      if (document.body === null) return () => {};
      const host = document.createElement('div');
      host.setAttribute('data-keyboard-skin-captions', '');
      host.setAttribute('aria-hidden', 'true');
      for (const glyph of CAPTION_GLYPHS) {
        const cell = document.createElement('span');
        cell.setAttribute('data-caption', glyph.name);
        cell.innerHTML = '<svg width="10" height="10" viewBox="0 0 10 10" fill="none" '
          + 'stroke="' + glyph.color + '" stroke-width="1" stroke-linecap="round">'
          + glyph.body + '</svg>';
        host.append(cell);
      }
      document.body.append(host);
      return () => { host.remove(); };
    };

    return {
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(() => ctx.theme.overrideTokens(SOURCE, TOKENS),
          `${SOURCE}: alias token override layer`);
        const style = document.createElement('style');
        style.setAttribute('data-keyboard-skin', 'navy-frame');
        style.textContent = SKIN_CSS;
        document.head.append(style);
        ctx.effect(() => () => { style.remove(); }, `${SOURCE}: navy ink scope`);
        ctx.effect(mountCaptions, `${SOURCE}: window buttons`);
      },
    };
  },
});
