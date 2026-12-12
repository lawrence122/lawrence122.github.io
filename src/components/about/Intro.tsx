import { GraduationCap } from "lucide-react"
import UnderlinedLink from "../layout/UnderlinedLink"
import Chip from "../layout/Chip"
import { truncate } from "../../utils/truncate"
import type { AboutProps } from "../../types/AboutProps.type"
import type { About } from "../../content"
import { PerfumeWave, Skate } from "../decor/Icons"

const sectionTitle = "font-greeting text-4xl text-copper"
const hobbyIcons = { fragrance: <PerfumeWave className="size-6" />, skate: <Skate className="size-6" /> }
const edge = "border-walnut dark:border-copper"

type Props = About & { isHome: boolean }

const Intro: React.FC<Props> = ({
  isHome, greeting, intro, maxChars, photo, photoAlt, callouts, timeline, focus, skills, hobbies,
}) => {
  const Greeting = isHome ? "h3" : "h2"

  return (
    <>
      <div className="text-left grid grid-cols-1 gap-12 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-12">
        {/* Portrait side */}
        <div className="relative flex min-h-105 items-center justify-center sm:min-h-85">
          {/* <div className={`absolute right-0 top-0 z-10 rounded-tr-xl border-r-2 border-t-2 ${edge} px-3 py-2`}>
            <p className="font-serif text-xs">{callouts[0]}</p>
          </div> */}

          <div className="relative mt-6 h-72.5 w-62.5 sm:h-75 sm:w-67.5">
            <div className="absolute inset-2 -rotate-2 rounded-[48%] border-[9px] border-walnut bg-cream shadow-2xs">
              <div className="absolute inset-2 overflow-hidden rounded-[48%] border-2 border-[#80552f] bg-cream">
                {photo && <img src={photo} alt={photoAlt} className="h-full w-full object-cover" />}
              </div>
            </div>
            <span className="absolute -left-2 top-4 font-serif text-4xl text-[#a56b34] drop-shadow">❧</span>
            <span className="absolute -right-2 top-4 rotate-180 font-serif text-4xl text-[#a56b34] drop-shadow">❧</span>
            <span className="absolute -left-3 bottom-8 -rotate-35 font-serif text-4xl text-[#a56b34]">❧</span>
            <span className="absolute -right-3 bottom-8 rotate-35 font-serif text-4xl text-[#a56b34]">❧</span>
            <span className="absolute -bottom-2 left-[35%] text-4xl text-[#c48c65]">✿</span>
            <span className="absolute -bottom-1 right-[17%] text-3xl text-[#47796f]">❋</span>
            <span className="absolute -bottom-4 right-[5%] text-3xl text-[#a64b5b]">❧</span>
          </div>

          {/* <div className={`absolute right-0 top-[42%] hidden w-[38%] border-b-2 ${edge} pb-1 sm:block`}>
            <p className="font-serif text-xs">{callouts[1]}</p>
          </div>
          <div className={`absolute bottom-0 left-0 w-[48%] rounded-b-xl border-b-2 border-l-2 border-r-2 ${edge} px-4 py-2 sm:w-[43%]`}>
            <p className="font-serif text-xs">{callouts[2]}</p>
          </div> */}
        </div>

        {/* Introduction side */}
        <div className="flex flex-col items-start gap-4 pb-4 sm:pl-2 lg:pl-5">
          <h2 className="font-greeting text-5xl leading-tight sm:text-6xl">{greeting}</h2>
          {isHome ? (
            <p className="max-w-prose text-base leading-relaxed sm:text-lg">{truncate(intro.join(" "), maxChars)}</p>
          ) : (
            intro.map((p, i) => <p key={i} className="max-w-prose text-base leading-relaxed sm:text-lg">{p}</p>)
          )}
          {isHome && <UnderlinedLink link="/about" key={""} />}
        </div>
      </div>

      {!isHome && (
        <div className="text-left grid gap-14 px-4 pb-12 sm:px-6 lg:grid-cols-12 lg:px-12">
          <section className="space-y-6 lg:col-span-7">
            <h2 className={sectionTitle}><GraduationCap className="mr-2 inline" />Path</h2>
            <ol className="space-y-6 border-l-2 border-dashed border-copper pl-6">
              {timeline.map((t) => (
                <li key={t.title}>
                  <p className="font-serif text-sm text-bronze dark:text-copper">{t.when}</p>
                  <h3 className="text-xl">{t.title}</h3>
                  <p className="mt-1 leading-relaxed opacity-90">{t.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-6 lg:col-span-5">
            <h2 className={sectionTitle}>What I focus on</h2>
            {focus.map((f) => (
              <div key={f.title}>
                <h3 className="text-xl">{f.title}</h3>
                <p className="mt-1 leading-relaxed opacity-90">{f.text}</p>
              </div>
            ))}
          </section>

          <section className="space-y-5 lg:col-span-12">
            <h2 className={sectionTitle}>Toolbox</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {Object.entries(skills).map(([group, items]) => (
                <div key={group}>
                  <h3 className="mb-3 font-serif text-bronze dark:text-copper">{group}</h3>
                  <div className="flex flex-wrap gap-2">{items.map((s) => <Chip key={s}>{s}</Chip>)}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6 lg:col-span-12">
            <h2 className={sectionTitle}>Beyond the code</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {hobbies.map((x) => {
                return (
                  <div key={x.title} className="rounded-2xl border border-copper/50 p-6">
                    <div className="flex flex-row gap-4">
                      {hobbyIcons[x.icon]}
                      <h3 className="flex text-xl justify-center items-center font-serif">{x.title}</h3>
                    </div>
                    <p className="mt-2 leading-relaxed opacity-90">{x.text}</p>
                  </div>
                )
              })}
            </div>
          </section>
        </div>
      )}
    </>
  )
}

export default Intro
