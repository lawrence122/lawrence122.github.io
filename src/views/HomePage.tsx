import DottedFrame from "../components/layout/DottedFrame"
import Intro from "../components/pages/Intro"
import { aboutMeData } from "../utils/ProjectData"
import ProjectGallery from "../components/projects/ProjectGallery"

const HomePage = () => {
  return (
    <>
      <DottedFrame title={"About Me"} children={<Intro isHome={true} {...aboutMeData} />} id={"about"}  />
      <DottedFrame title={"Projects"} children={<ProjectGallery isHome={true} />} id={"projects"} />
    </>
  )
}

export default HomePage