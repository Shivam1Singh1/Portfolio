import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function readStoredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'dark' || stored === 'light' ? stored : null
  } catch {
    return null
  }
}

function applyTheme(theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  // Tells the browser which palette to use for form controls and scrollbars
  root.style.colorScheme = theme
}

/**
 * Light/dark theme with an explicit user choice persisted to localStorage.
 * Until the user picks one, the OS preference wins — and keeps winning if the
 * OS flips (e.g. at sunset).
 */
export default function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return readStoredTheme() ?? getSystemTheme()
  })

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event) => {
      // Only follow the OS while the visitor hasn't made an explicit choice
      if (!readStoredTheme()) setTheme(event.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* storage blocked (private mode) — the toggle still works for this session */
      }
      return next
    })
  }, [])

  return { theme, toggleTheme, isDark: theme === 'dark' }
}
