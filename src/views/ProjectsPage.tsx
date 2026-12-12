import { useSearchParams } from "react-router"
import DottedFrame from "../components/layout/DottedFrame"
import ProjectGallery from "../components/projects/ProjectGallery"
import { allTags, projects, site } from "../content"
import TagFilter from "../components/projects/TagFilter"

const ProjectsPage = () => {
  // the filter lives in the URL (/projects?tag=web) so it can be shared and survives refresh
  const [params, setParams] = useSearchParams()
  const tag = params.get("tag")
  const visible = tag ? projects.filter((p) => p.tags.includes(tag)) : projects

  return (
    <>
      <title>{`Projects | ${site.name}`}</title>
      <DottedFrame id="projects" title="Projects">
        <TagFilter tags={allTags} active={tag} onChange={(t) => setParams(t ? { tag: t } : {})} />
        <ProjectGallery projects={visible} />
      </DottedFrame>
    </>
  )
}

export default ProjectsPage
