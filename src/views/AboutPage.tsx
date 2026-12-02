import DottedFrame from "../components/layout/DottedFrame"
import Intro from "../components/pages/Intro"
import { aboutMeData } from "../utils/ProjectData"

const AboutPage = () => {
  return (
    <main className="h-full overflow-x-hidden px-4 sm:px-8 lg:px-12">
      <DottedFrame id={"about_me"} title={"About Me"} children={<Intro isHome={false} {...aboutMeData} />} />
    </main>
  )
}

export default AboutPage