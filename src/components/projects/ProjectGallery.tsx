import ProjectCard from "./ProjectCard"
import UnderlinedLink from "../layout/UnderlinedLink"
import type { Project, ProjectLayout } from "../../content"

const pattern: ProjectLayout[] = ["large", "small", "tall", "wide"]

type Props = { projects: Project[]; showAllLink?: boolean }

const ProjectGallery: React.FC<Props> = ({ projects, showAllLink = false }) => (
  <div className="px-2 py-6 sm:px-6">
    {projects.length === 0 ? (
      <p className="text-left font-serif text-lg">New projects are on their way.</p>
    ) : (
      <div className="grid grid-cols-1 items-start gap-x-8 gap-y-14 sm:grid-cols-6 lg:grid-cols-12">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} layout={p.layout ?? pattern[i % pattern.length]} />
        ))}
      </div>
    )}
    {showAllLink && (
      <div className="mt-10 text-left">
        <UnderlinedLink link="/projects" text="View more projects" />
      </div>
    )}
  </div>
)

export default ProjectGallery
