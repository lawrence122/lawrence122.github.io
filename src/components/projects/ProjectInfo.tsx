import Chip from "../layout/Chip"
import UnderlinedLink from "../layout/UnderlinedLink"
import { truncate } from "../../utils/truncate"
import type { Project } from "../../content"

const ProjectInfo: React.FC<{ project: Project }> = ({ project }) => (
  <div className="flex flex-col items-start gap-3 text-left">
    <h3 className="text-xl font-normal tracking-tight">{project.title}</h3>
    <p className="max-w-md text-sm leading-relaxed">{truncate(project.summary, 150)}</p>
    {project.skills.length > 0 && (
      <ul className="flex flex-wrap gap-2" aria-label="Skills">
        {project.skills.slice(0, 4).map((s) => (
          <li key={s}><Chip>{s}</Chip></li>
        ))}
      </ul>
    )}
    <UnderlinedLink link={`/projects/${project.id}`} ariaLabel={`More details about ${project.title}`} />
  </div>
)

export default ProjectInfo
