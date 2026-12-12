import { Sparkles } from "lucide-react"
import { NavLink } from "react-router"

type Props = { link: string; text?: string; ariaLabel?: string }

const UnderlinedLink: React.FC<Props> = ({ link, text = "More Details", ariaLabel }) => (
  <NavLink to={link} aria-label={ariaLabel} className="group inline-flex flex-col font-serif text-sm">
    <span>{text}</span>
    <span className="relative mt-0.5 flex items-center" aria-hidden="true">
      <span className="absolute h-[2.5px] w-full origin-left scale-x-0 rounded-2xl bg-copper transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100 dark:bg-gray-orange" />
      <Sparkles className="absolute -right-5 -top-3 size-5 text-copper opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 dark:text-gray-orange" />
    </span>
  </NavLink>
)

export default UnderlinedLink