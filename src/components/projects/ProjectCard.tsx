import { Link } from "react-router"
import ProjectImage from "./ProjectImage"
import ProjectInfo from "./ProjectInfo"
import type { Project, ProjectLayout } from "../../content"

const layoutClasses: Record<ProjectLayout, string> = {
  large: "sm:col-span-4 lg:col-span-6",
  small: "sm:col-span-3 lg:col-span-4",
  tall: "sm:col-span-3 lg:col-span-5",
  wide: "sm:col-span-4 lg:col-span-7",
}

const ProjectCard: React.FC<{ project: Project; layout: ProjectLayout }> = ({ project, layout }) => (
  <article className={`flex min-w-0 flex-col gap-5 lg:even:mt-12 ${layoutClasses[layout]}`}>
    <ProjectInfo project={project} />
    <Link to={`/projects/${project.id}`} aria-label={`Open ${project.title}`} tabIndex={-1}>
      <ProjectImage project={project} layout={layout} />
    </Link>
  </article>
)

export default ProjectCard
