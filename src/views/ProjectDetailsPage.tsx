import { ExternalLink, GitBranch } from "lucide-react"
import { useParams } from "react-router"
import Chip from "../components/layout/Chip"
import DottedFrame from "../components/layout/DottedFrame"
import UnderlinedLink from "../components/layout/UnderlinedLink"
import PictureFrame from "../components/projects/PictureFrame"
import { getNeighbours, getProject, site } from "../content"
import { pillButton } from "../utils/ui"
import { toVideoSource } from "../utils/video"
import ErrorPage from "./ErrorPage"

const ProjectDetailsPage = () => {
  const { id = "" } = useParams()
  const p = getProject(id)
  if (!p) return <ErrorPage />

  const video = p.demoVideo ? toVideoSource(p.demoVideo) : null
  const { prev, next } = getNeighbours(p.id)

  return (
    <>
      <title>{`${p.title} | ${site.name}`}</title>
      <meta name="description" content={p.summary} />
      <DottedFrame id={`project-${p.id}`} title={p.title}>
        <div className="grid gap-10 pt-6 text-left lg:grid-cols-5">
          <div className="space-y-8 lg:col-span-3">
            {video ? (
              <div className="aspect-video overflow-hidden rounded-lg border-2 border-copper/60 bg-black">
                {video.kind === "file" ? (
                  <video src={video.src} controls preload="metadata" className="h-full w-full" />
                ) : (
                  <iframe
                    src={video.src}
                    title={`${p.title} demo`}
                    loading="lazy"
                    allow="fullscreen; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="h-full w-full"
                  />
                )}
              </div>
            ) : (
              <PictureFrame src={p.image} alt={p.imageAlt ?? p.title} shape={p.shape} frameSrc={p.frameSrc} className="h-96 w-full" eager />
            )}

            {p.skills.length > 0 && (
              <section>
                <h2 className="mb-3 font-greeting text-3xl text-copper">Skillset</h2>
                <ul className="flex flex-wrap gap-2">
                  {p.skills.map((s) => <li key={s}><Chip>{s}</Chip></li>)}
                </ul>
              </section>
            )}
          </div>

          <div className="space-y-6 lg:col-span-2">
            <div className="space-y-4 text-base leading-relaxed">
              {p.description.map((d, i) => <p key={i}>{d}</p>)}
            </div>

            {(p.github || p.liveUrl) && (
              <div className="flex flex-wrap gap-3">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className={pillButton}>
                    <GitBranch aria-hidden="true" size={16} /> View on GitHub
                  </a>
                )}
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={pillButton}>
                    <ExternalLink aria-hidden="true" size={16} /> Live site
                  </a>
                )}
              </div>
            )}

            <nav aria-label="Projects" className="flex flex-wrap items-start gap-x-8 gap-y-4 pt-4">
              <UnderlinedLink link="/projects" text="All projects" />
              {prev && <UnderlinedLink link={`/projects/${prev.id}`} text={`← ${prev.title}`} />}
              {next && <UnderlinedLink link={`/projects/${next.id}`} text={`${next.title} →`} />}
            </nav>
          </div>
        </div>
      </DottedFrame>
    </>
  )
}

export default ProjectDetailsPage
