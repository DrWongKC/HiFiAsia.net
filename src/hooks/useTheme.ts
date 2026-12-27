import { useEffect, useState } from 'react'
import type { ThemeMode } from '../types/article.ts'

const THEME_STORAGE_KEY = 'hifiasia-theme'

function readStoredTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') {
      return saved
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }

  if (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: light)').matches
  ) {
    return 'light'
  }

  return 'dark'
}

export interface UseThemeResult {
  readonly theme: ThemeMode
  readonly toggleTheme: () => void
}

/**
 * Manages persisted light/dark listening-room theme state synced to `data-theme`.
 */
export function useTheme(): UseThemeResult {
  const [theme, setTheme] = useState<ThemeMode>(readStoredTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage persistence failures silently.
    }
  }, [theme])

  function toggleTheme(): void {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return { theme, toggleTheme }
}
