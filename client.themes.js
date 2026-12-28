/**
 * Theme registry.
 *
 * Adding a theme is four steps:
 *   1. drop `client.theme-<name>.js` beside this file, registering itself with
 *      `chunk: 'client.theme-<name>.js'` and default-exporting
 *      `{ id, label, tokens?, style?, mount? }`,
 *   2. add `'./client.theme-<name>.js'` to this file's `deps` and `require` it,
 *   3. add the descriptor to `THEMES`,
 *   4. add its id to the `theme` enum in `index.js`.
 *
 * `tokens` is the map handed to `ctx.theme.overrideTokens`, shaped
 * `{ '--token': { light, dark } }`. `style` is a stylesheet appended to
 * `document.head`. `mount` is a function returning its own cleanup, for
 * anything that has to touch the DOM.
 */
window.__ModuleLoader__.load({
  id: 'dsh-contrast-theme',
  chunk: 'client.themes.js',
  deps: ['./client.theme-original.js', './client.theme-navy-frame.js'],
  factory(require) {
    const original = require('./client.theme-original.js')
    const navyFrame = require('./client.theme-navy-frame.js')

    /** Every theme, in the order the picker shows them. */
    const THEMES = [original, navyFrame]

    /** The ids the `theme` config accepts, in picker order. */
    const THEME_IDS = THEMES.map((theme) => theme.id)

    /** The theme applied when the row carries no usable selection. */
    const DEFAULT_THEME_ID = 'navy-frame'

    /**
     * Resolve one theme id to its descriptor.
     * @param id - the configured theme id.
     * @returns the descriptor, or the default theme when the id is unknown.
     */
    const resolveTheme = (id) =>
      THEMES.find((theme) => theme.id === id)
      ?? THEMES.find((theme) => theme.id === DEFAULT_THEME_ID)
      ?? original

    return { THEMES, THEME_IDS, DEFAULT_THEME_ID, resolveTheme }
  },
})
