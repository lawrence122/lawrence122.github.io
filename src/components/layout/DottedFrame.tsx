import type { PropsWithChildren } from "react"
import { Star, Diamond } from "../decor/Icons"

const line = "border-dashed border-tangerine dark:border-copper"
type Props = PropsWithChildren<{
  id: string
  title: string
  /** 1 for the page's main heading, 2 for secondary frames (e.g. on Home). */
  level?: 1 | 2
}>

/** Full-width dashed frame with a script title and corner stars. */
const DottedFrame: React.FC<Props> = ({ id, title, level = 1, children }) => {
  const Heading = level === 1 ? "h1" : "h2"

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto w-full max-w-450 px-8 py-12 md:px-14 lg:px-16">
      <div className={`relative rounded-br-3xl border-b-2 border-r-2 ${line} px-6 pb-16 pt-4 md:px-8`}>
        {/* top line, starts after the title */}
        <div className={`absolute left-[30%] right-0 top-7 hidden border-t-2 ${line} md:block`}>
          <Diamond className="-left-1 -top-1.25" />
        </div>
        {/* left line, starts under the title */}
        <div className={`absolute bottom-0 left-0 top-20 hidden border-l-2 ${line} md:block`}>
          <Diamond className="-left-1.25 -top-1" />
        </div>

        <Star tone="dark" className="absolute -right-6 -top-2 size-11" />
        <Star tone="bright" className="absolute -right-4 top-3 size-14" />
        <Star tone="mid" className="absolute -bottom-8 -left-8 size-16" />

        <h1 className="absolute pl-4 left-0 z-10 -translate-y-1/2 whitespace-nowrap font- text-5xl font-normal leading-none tracking-tight sm:-top-3 sm:text-4xl lg:text-6xl">
          {title}
        </h1>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}

export default DottedFrame
