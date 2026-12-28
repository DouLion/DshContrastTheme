/**
 * Theme registry.
 *
 * Adding a theme is four steps:
 *   1. drop `client.theme-<name>.js` beside this file, registering itself with
 *      `chunk: 'client.theme-<name>.js'` and returning
 *      `{ id, label, tokens?, style?, mount? }`,
 *   2. add `'./client.theme-<name>.js'` to this file's `deps` and `require` it,
 *   3. add the descriptor to `THEMES`,
 *   4. run `node scripts/check-themes.mjs`.
 *
 * `tokens` is the map handed to `ctx.theme.overrideTokens`, shaped
 * `{ '--token': { light, dark } }`; `client.roles.js` expands a role table
 * into it. `style` is a stylesheet appended to `document.head`. `mount` is a
 * function returning its own cleanup, for anything that has to touch the DOM.
 */
window.__ModuleLoader__.load({
  id: 'dsh-contrast-theme',
  chunk: 'client.themes.js',
  deps: [
    './client.theme-original.js',
    './client.theme-navy-frame.js',
    './client.theme-catppuccin.js',
    './client.theme-gruvbox.js',
  ],
  factory(require) {
    const original = require('./client.theme-original.js')
    const navyFrame = require('./client.theme-navy-frame.js')
    const catppuccin = require('./client.theme-catppuccin.js')
    const gruvbox = require('./client.theme-gruvbox.js')

    /** Every theme, in the order the picker shows them. */
    const THEMES = [original, navyFrame, catppuccin, gruvbox]

    /** The ids the picker can hand back, in picker order. */
    const THEME_IDS = THEMES.map((theme) => theme.id)

    /** The theme applied when nothing has been chosen yet. */
    const DEFAULT_THEME_ID = 'navy-frame'

    /**
     * Resolve one theme id to its descriptor.
     * @param id - the selected theme id.
     * @returns the descriptor, or the default theme when the id is unknown.
     */
    const resolveTheme = (id) =>
      THEMES.find((theme) => theme.id === id)
      ?? THEMES.find((theme) => theme.id === DEFAULT_THEME_ID)
      ?? original

    return { THEMES, THEME_IDS, DEFAULT_THEME_ID, resolveTheme }
  },
})
