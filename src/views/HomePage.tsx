import DottedFrame from "../components/layout/DottedFrame"
import Intro from "../components/about/Intro"
import ProjectGallery from "../components/projects/ProjectGallery"
import { about, homeProjects, site } from "../content"

const HomePage = () => {
  return (
    <>
      <title>{`${site.name} | Portfolio`}</title>
      <meta name="description" content={site.description} />
      <h1 className="sr-only">{site.name}: {site.tagline}</h1>

      <DottedFrame id="about" title="About Me" level={2}>
        <Intro isHome {...about} />
      </DottedFrame>
      <DottedFrame id="projects" title="Projects" level={2}>
        <ProjectGallery projects={homeProjects(3)} showAllLink />
      </DottedFrame>
    </>
  )
}

export default HomePage