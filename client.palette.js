/**
 * Shared palette for the theme collection.
 *
 * Every theme draws from the same keyboard: cream is the field, navy is the
 * frame, and crimson / gold / mint are points. A theme picks which part plays
 * which role; it does not invent new colours.
 */
window.__ModuleLoader__.load({
  id: 'dsh-contrast-theme',
  chunk: 'client.palette.js',
  factory() {
    /** Cream keycaps: the field. */
    const CREAM = { hi: '#fdf9f3', base: '#f6f0e7', low: '#efe7db', deep: '#e6dccc', darker: '#dacdb8' }
    /** Navy modifier keys: the frame. */
    const NAVY = { hi: '#5a6780', base: '#414d66', deep: '#333d52', darker: '#28303f' }
    /** Crimson arrow cluster: the accent point. */
    const RED = { hi: '#d9604f', base: '#c0392b', deep: '#9e2b20' }
    /** Gold spacebar: the warm point. */
    const GOLD = { hi: '#e9b949', base: '#d9a32e', deep: '#a87a1e' }
    /** Mint ESC: the singular point. */
    const MINT = { hi: '#6fc49b', base: '#3e8e6e', deep: '#2a5e48' }
    /** Charcoal case: code, tooltips, toasts. */
    const INK = { base: '#2b2f38', soft: '#5c6472', mute: '#8b9099', faint: '#b4b8be' }
    /** Dark surfaces. */
    const DARK = { deep: '#191c21', base: '#1e2127', low: '#252931', mid: '#2c313a', high: '#343a44' }
    /** Light ink for use on a dark surface. */
    const ON_DARK = { base: '#f2ebe1', soft: '#c3c6cc', mute: '#8a8f98' }
    /** Ink for use on the navy block. */
    const ON_NAVY = { hi: '#f7f2ea', base: '#f2ebe1', soft: '#c6cad2', mute: '#9aa3b2', faint: '#7b8494' }

    /** A light/dark pair for one token. */
    const pair = (light, dark) => ({ light, dark })

    /** One value for both palettes. */
    const both = (value) => ({ light: value, dark: value })

    return { CREAM, NAVY, RED, GOLD, MINT, INK, DARK, ON_DARK, ON_NAVY, pair, both }
  },
})
