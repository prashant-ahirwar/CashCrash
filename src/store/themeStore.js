import { create } from 'zustand'
import { loadJson, saveJson } from '../utils/storage'

const STORAGE_KEY = 'theme'

function getSystemTheme() {
  try {
    return window?.matchMedia?.('(prefers-color-scheme: dark)')?.matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

const defaultState = {
  theme: 'light',
}

export const useThemeStore = create((set, get) => ({
  ...(() => {
    const loaded = loadJson(STORAGE_KEY, defaultState)
    if (!loaded?.theme) return { theme: getSystemTheme() }
    return loaded
  })(),

  setTheme: (theme) => {
    const next = theme === 'dark' ? 'dark' : 'light'
    saveJson(STORAGE_KEY, { theme: next })
    set({ theme: next })
  },

  toggleTheme: () => {
    const curr = get().theme
    const next = curr === 'dark' ? 'light' : 'dark'
    saveJson(STORAGE_KEY, { theme: next })
    set({ theme: next })
  },
}))
