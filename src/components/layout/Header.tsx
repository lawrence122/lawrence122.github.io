import { useState } from "react"
import { Menu, Sparkles, X } from "lucide-react"
import { NavLink } from "react-router"
import { PerfumeStar } from "../decor/Icons"
import ThemeToggle from "./ThemeToggle"

const navItems = [
  { label: "Home", path: "/", end: true },
  { label: "Projects", path: "/projects", end: false },
  { label: "About", path: "/about", end: false },
]

const Header = () => {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-100 border-b border-copper/30 bg-beige dark:bg-burgundy" >
      <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-4 px-4 py-2" >
        <NavLink to="/" onClick={close} aria-label="Home" >
          <PerfumeStar className="size-8 text-walnut hover:text-sage dark:text-tangerine dark:hover:text-gray-orange" />
        </NavLink>

        <button type="button" aria-expanded={open} aria-controls="main-menu"
          onClick={() => setOpen((o) => !o)}
          className="rounded-lg p-2 text-walnut hover:bg-gray-orange focus-visible:outline-2 focus-visible:outline-walnut lg:hidden dark:text-orange dark:hover:bg-gray-orange/50"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
        </button>

        <ul id="main-menu"
          className={`${open ? "order-last flex basis-full flex-col items-center gap-4 pb-3 pt-2" : "hidden"} lg:order-none lg:flex lg:basis-auto lg:flex-row lg:gap-8 lg:p-0`}
        >
          {navItems.map(({ label, path, end }) => (
            <li key={path}>
              <NavLink to={path} end={end} onClick={close}
                className={({ isActive }) =>
                  `group relative block pb-1 font-serif text-sm uppercase tracking-wider transition-colors duration-300 ${
                    isActive
                      ? "font-extrabold text-sage hover:text-walnut dark:text-sage-bright dark:hover:text-gray-orange"
                      : "font-semibold text-walnut hover:text-sage dark:text-gray-orange dark:hover:text-sage-bright"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    <span aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[2.5px] origin-left bg-current transition-transform duration-300 ease-out ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                    />
                    <Sparkles aria-hidden="true" className="absolute -right-5 -top-2.5 size-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <ThemeToggle />
      </nav>
    </header>
  )
}

export default Header