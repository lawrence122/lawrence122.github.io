import { Sparkles } from "lucide-react"
import { NavLink } from "react-router-dom"
import Star from "../decor/Stars"

const UnderlinedLink: React.FC<{ key: string, text?: string, link: string }> = ({ key, text = "More Details", link }) => {
  return (
    <NavLink key={`${key}_details_link`} to={link}
      // href={project.href ?? `/projects/${project.id}`}
      // className="relative group cursor-pointer font-serif w-fit mt-2"
      className="group inline-flex flex-col font-serif text-xs"
    >
      <span>{text}</span>
      <span className="relative mt-0.5 flex items-center" >
        <span className="absolute w-full h-[2.5px] rounded-2xl bg-copper dark:bg-gray-orange origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100" />
        <Sparkles className="absolute -right-5 -top-2.95 text-copper dark:text-gray-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </span>
    </NavLink>
  )
}

export default UnderlinedLink