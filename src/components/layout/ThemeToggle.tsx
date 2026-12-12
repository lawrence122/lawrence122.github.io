import { useTheme } from "../../theme/useTheme"

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const dark = theme === "dark"

  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode"
      onClick={toggleTheme}
      className={`flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-burgundy/15 p-1 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper md:h-6 md:w-11 ${dark ? "bg-copper" : "bg-gray-orange"}`}
    >
      <span
        className={`flex size-3 items-center justify-center rounded-full shadow-sm transition-transform duration-500 ease-in-out md:size-4 ${dark ? "translate-x-4 bg-burgundy md:translate-x-5" : "translate-x-0 bg-cream"}`}
      >
        <span aria-hidden="true" className="scale-60 text-xs md:text-sm">{dark ? "🌙" : "☀️"}</span>
      </span>
    </button>
  )
}
