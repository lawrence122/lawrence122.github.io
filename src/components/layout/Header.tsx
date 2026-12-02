import { Sparkles } from "lucide-react"
import { useState } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { useTheme } from "./ThemeProvider"
import { PerfumeStar } from "../../assets/Icons"

const Header = () => {
  const loc = useLocation()
  const { theme, toggleTheme } = useTheme()
  const [ isActive, setIsActive ] = useState(false)
  const navItems = [{ label: "Home", path: '/' }, { label: "Projects", path: '/projects' }, { label: "About", path: '/about'}]
  const [ activeNav, setActiveNav ] = useState(loc.pathname)

  return (
    <header className="fixed top-0 left-0 z-100 w-full bg-beige dark:bg-burgundy border-b border-copper/30" >
      <nav className="w-full gap-x-4 px-4 py-2 flex items-center justify-center" >
        {/* Logo */}
        <NavLink key='logo' to={'/'} onClick={() => setActiveNav('/')} >
          <PerfumeStar className="size-8 text-walnut hover:text-sage dark:text-tangerine dark:hover:text-gray-orange" />
        </NavLink>

        {/* Mobile Menu Button */}
        <button type="button" onClick={() => setIsActive(!isActive)} aria-expanded={isActive}
          className="inline-flex items-center p-2 ml-1 text-sm text-walnut rounded-lg lg:hidden hover:bg-gray-orange focus:outline-none focus:ring-2 focus:ring-walnut dark:text-orange dark:hover:bg-gray-orange/50 dark:focus:ring-gray-orange"
        >
          <span className="sr-only">Open main menu</span>
          <svg className={`w-6 h-6 ${isActive ? "hidden" : "block"}`}
            fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"
          >
            <path fillRule="evenodd" clipRule="evenodd"
              d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
            />
          </svg>
          <svg className={`w-6 h-6 ${isActive ? "block" : "hidden"}`}
            fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"
          >
            <path fillRule="evenodd" clipRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            />
          </svg>
        </button>

        {/* Navigation Links */}
        <div className={`${ isActive ? "block" : "hidden" } justify-between items-center w-full lg:flex lg:w-auto lg:order-1`} >
          <div className="flex flex-col mt-4 space-y-4 font-medium lg:flex-row lg:space-x-8 lg:mt-4">
            {navItems.map(({ label, path }) => (
              <NavLink key={label} to={path} onClick={() => setActiveNav(path) }
                className={`uppercase tracking-wider text-sm transition-colors duration-300 group relative pb-1 font-serif ${
                      (activeNav === path) ? `text-sage hover:text-walnut font-extrabold
                                              dark:text-sage-bright dark:hover:text-gray-orange`
                                            : `text-walnut hover:text-sage origin-left
                                                dark:text-gray-orange dark:hover:text-sage-bright font-semibold`
                    }`}
              >
                {label}
                <span className="relative mt-0.5 flex items-center" >
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2.5px] origin-left bg-current transition-transform duration-300 ease-out ${
                      activeNav === label ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                  <Sparkles className={`h-5 w-5 absolute -right-4.5 top-[-11.25px] opacity-0
                        group-hover:opacity-100 transition-opacity duration-300
                        ${(activeNav === path) ? `font-semibold text-walnut hover:text-walnut dark:text-gray-orange`
                                            : `text-sage hover:text-sage dark:text-sage-bright origin-left font-extrabold `
                                      }`} />
                </span>
              </NavLink>
            ))}
          </div>
        </div>

        {/* Theme button */}
        <div role="switch" onClick={toggleTheme}
          aria-checked={theme === "dark"}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          className={`flex items-center rounded-full
                      w-7 h-4 sm:w-9 sm:h-5 md:w-11 md:h-6
                      p-1 cursor-pointer border border-burgundy/15
                      transition-colors duration-300
                      ${theme === "light" ? "bg-gray-orange" : "bg-copper" }`}
        >
          <span
            className={`flex items-center justify-center
                        h-2 w-2 sm:h-3 sm:w-3 md:h-4 md:w-4
                        rounded-full shadow-sm
                        transition-all duration-500 ease-in-out
                        ${theme === "light"
                          ? "translate-x-0 bg-cream"
                          : "translate-x-3 sm:translate-x-4 md:translate-x-5 bg-burgundy"}`}
          >
            <span className="inline-block origin-center scale-[0.6] text-[8px] sm:text-xs md:text-sm">
              {theme === "light" ? "☀️" : "🌙" }
            </span>
          </span>
        </div>
      </nav>
    </header>
  )
}

export default Header