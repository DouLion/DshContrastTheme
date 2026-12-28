/**
 * Theme: original.
 *
 * The built-in DeepSeek Harness palette, untouched. It exists so the
 * collection always has a way back: selecting it applies no token override
 * and no stylesheet, which is exactly what an uninstalled plugin looks like.
 *
 * A theme may leave any of `tokens`, `style` and `mount` out; the loader skips
 * whatever is absent.
 */
window.__ModuleLoader__.load({
  id: 'dsh-contrast-theme',
  chunk: 'client.theme-original.js',
  factory() {
    return {
      id: 'original',
      label: 'Original',
      tokens: null,
      style: null,
      mount: null,
    }
  },
})
