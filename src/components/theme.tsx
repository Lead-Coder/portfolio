import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Theme = 'light' | 'dark'
const ThemeContext = createContext({ theme: 'light' as Theme, toggle: () => {} })

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [override, setOverride] = useState<Theme | null>(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme')
      return saved === 'dark' || saved === 'light' ? saved : null
    } catch { return null }
  })
  const media = matchMedia('(prefers-color-scheme: dark)')
  const [system, setSystem] = useState<Theme>(media.matches ? 'dark' : 'light')
  const theme = override ?? system

  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme: dark)')
    const update = () => setSystem(query.matches ? 'dark' : 'light')
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#111310' : '#f5f5ed')
  }, [theme])

  return <ThemeContext.Provider value={{ theme, toggle: () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setOverride(next)
    try { localStorage.setItem('portfolio-theme', next) } catch { /* Theme still applies for this session. */ }
  } }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
