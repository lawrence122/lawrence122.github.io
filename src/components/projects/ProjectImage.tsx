import { Star } from "../decor/Icons"
import PictureFrame from "./PictureFrame"
import type { Project, ProjectLayout } from "../../content"

const aspect: Record<ProjectLayout, string> = {
  large: "aspect-4/3",
  small: "aspect-square",
  tall: "aspect-3/4",
  wide: "aspect-5/3",
}

const ProjectImage: React.FC<{ project: Project; layout: ProjectLayout }> = ({ project: p, layout }) => (
  <div className="group w-full">
    {p.hanging && (
      <div aria-hidden="true" className="mx-auto -mb-1 flex w-32 flex-col items-center">
        <Star tone="bright" className="size-8" />
        <svg viewBox="0 0 160 40" className="-mt-2 h-8 w-full text-copper">
          <path d="M80 0 L10 40 M80 0 L150 40" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      </div>
    )}
    <PictureFrame
      src={p.image}
      alt={p.imageAlt ?? p.title}
      shape={p.shape}
      frameSrc={p.frameSrc}
      className={`w-full ${aspect[layout]}`}
    />
  </div>
)

export default ProjectImage
