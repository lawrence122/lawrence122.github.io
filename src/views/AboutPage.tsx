import DottedFrame from "../components/layout/DottedFrame"
import Intro from "../components/about/Intro"
import { about, site } from "../content"

const AboutPage = () => {
  return (
    <>
      <title>{`About | ${site.name}`}</title>
      <DottedFrame id="about" title="About Me">
        <Intro isHome={false} {...about} />
      </DottedFrame>
    </>
  )
}

export default AboutPage