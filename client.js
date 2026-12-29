/**
 * DSH Contrast Theme — a keyboard-palette theme collection for DeepSeek Harness.
 *
 * The entry is deliberately thin: it resolves the selected theme and applies
 * whatever that theme declares. Every colour lives in a `client.theme-*.js`
 * chunk, so adding a theme never touches this file.
 *
 * ## How the selection reaches the page
 *
 * A Client module does not receive its row's `config` — `apply` is handed an
 * empty object — so the choice is kept in `localStorage` under
 * {@link STORAGE_KEY} instead. That also makes switching instant: the picker
 * writes the key and re-applies in place, with no page reload.
 *
 * The Settings row registered below is that picker. `original` is one of its
 * options, which is what makes the built-in palette reachable again.
 */
window.__ModuleLoader__.load({
  id: 'dsh-contrast-theme',
  deps: ['./client.themes.js'],
  factory(require) {
    const React = require('react')
    const { THEMES, DEFAULT_THEME_ID, resolveTheme } = require('./client.themes.js')

    /** Token-override source name; one layer per package. */
    const SOURCE = 'contrast-theme'

    /** Where the selected theme id is kept. */
    const STORAGE_KEY = 'dsh-contrast-theme'

    /** The DOM event the picker raises after it changes the selection. */
    const CHANGE_EVENT = 'dsh-contrast-theme:change'

    /** Root attribute the desktop preload mirrors into Electron's nativeTheme. */
    const NATIVE_THEME_ATTRIBUTE = 'data-ds-theme-source'

    /** Read the stored theme id, falling back to the collection default. */
    const readStored = () => {
      try {
        return window.localStorage.getItem(STORAGE_KEY) ?? DEFAULT_THEME_ID
      } catch {
        return DEFAULT_THEME_ID
      }
    }

    /** Persist one theme id. */
    const writeStored = (id) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, id)
      } catch {
        /* storage can be unavailable; the in-memory choice still applies */
      }
    }

    /**
     * Make the desktop shell's native popup menus dark while a dark-frame
     * theme is active. The menus opened by the caption bar's «应用» / «编辑»
     * buttons are native Electron menus, not DOM: CSS tokens cannot reach
     * them, and the desktop preload only mirrors `html[data-ds-theme-source]`
     * into `nativeTheme.themeSource`. Pin that attribute to `dark` and watch
     * it, because the DSH theme presenter rewrites it on every theme change.
     *
     * Skipped while the DSH preference is `system`: forcing dark would flip
     * `prefers-color-scheme`, which the DSH theme runtime follows in system
     * mode, sending the presenter and this pin into a feedback loop.
     * @param themeLayer - the injected theme service.
     * @returns a disposer restoring the presenter's own value.
     */
    const pinNativeDark = (themeLayer) => {
      const root = document.documentElement
      let pinned = false
      const sync = () => {
        if (!root.hasAttribute('data-windows-titlebar')) return
        if (themeLayer.getTheme().preference === 'system') return
        if (root.getAttribute(NATIVE_THEME_ATTRIBUTE) !== 'dark') {
          root.setAttribute(NATIVE_THEME_ATTRIBUTE, 'dark')
        }
        pinned = true
      }
      sync()
      const observer = new MutationObserver(sync)
      observer.observe(root, {
        attributes: true,
        attributeFilter: [NATIVE_THEME_ATTRIBUTE, 'data-windows-titlebar'],
      })
      return () => {
        observer.disconnect()
        if (!pinned) return
        const snapshot = themeLayer.getTheme()
        const source = snapshot.preference === 'system' ? 'system' : snapshot.active.colorScheme
        if (root.getAttribute(NATIVE_THEME_ATTRIBUTE) !== source) {
          root.setAttribute(NATIVE_THEME_ATTRIBUTE, source)
        }
      }
    }

    /**
     * Apply one theme descriptor.
     * @param themeLayer - the injected `theme` service.
     * @param theme - the resolved descriptor.
     * @returns a function that undoes everything the theme added.
     */
    const applyTheme = (themeLayer, theme) => {
      const disposers = []
      if (theme.tokens != null) {
        disposers.push(themeLayer.overrideTokens(SOURCE, theme.tokens))
      }
      if (theme.style != null) {
        const style = document.createElement('style')
        style.setAttribute('data-contrast-theme', theme.id)
        style.textContent = theme.style
        document.head.append(style)
        disposers.push(() => { style.remove() })
      }
      if (theme.mount != null) {
        disposers.push(theme.mount())
      }
      if (theme.nativeTheme === 'dark') {
        disposers.push(pinNativeDark(themeLayer))
      }
      return () => {
        for (const dispose of disposers.reverse()) {
          try {
            dispose()
          } catch {
            /* a theme that fails to tear down must not block the next one */
          }
        }
      }
    }

    /**
     * A Settings row that switches the theme.
     * @returns the row element.
     */
    const ThemeRow = () => {
      const [selected, setSelected] = React.useState(readStored)
      const change = (event) => {
        const id = event.target.value
        writeStored(id)
        setSelected(id)
        window.dispatchEvent(new Event(CHANGE_EVENT))
      }
      return React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: '12px' } },
        React.createElement('span', null, '主题'),
        React.createElement('select', { value: selected, onChange: change },
          THEMES.map((theme) => React.createElement('option', { key: theme.id, value: theme.id }, theme.label))),
        React.createElement('span', { style: { opacity: 0.6, fontSize: 12 } }, '即时生效'),
      )
    }

    return {
      inject: ['theme', 'slots'],
      apply(ctx) {
        /** The live theme's disposer, replaced on every switch. */
        let disposeCurrent = () => {}

        /** Apply the stored theme, tearing the previous one down first. */
        const refresh = () => {
          disposeCurrent()
          disposeCurrent = applyTheme(ctx.theme, resolveTheme(readStored()))
        }

        refresh()
        window.addEventListener(CHANGE_EVENT, refresh)
        ctx.effect(() => () => {
          window.removeEventListener(CHANGE_EVENT, refresh)
          disposeCurrent()
        }, `${SOURCE}: live theme`)

        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item', id: 'contrast-theme', order: 40, label: '主题',
        }, ThemeRow))
      },
    }
  },
})
