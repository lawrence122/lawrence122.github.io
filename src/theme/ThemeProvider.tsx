import { useEffect, useState, type ReactNode } from "react"
import { THEME_STORAGE_KEY, ThemeContext, type Theme } from "./ThemeContext"

const getInitialTheme = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light"

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    document.documentElement.style.colorScheme = theme
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      /* storage blocked (private mode): the theme just won't persist */
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"))

  return <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>{children}</ThemeContext.Provider>
}
