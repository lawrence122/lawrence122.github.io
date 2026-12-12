// export type ProjectDetails = {
//   id: string
//   title: string
//   description: string
//   image: string
//   href: string
//   shape?: "rect" | "oval"
//   frameSrc?: string
//   hanging?: boolean // show the star + hanging string above the frame
// }


import type { ProjectLayout } from "./Projects.type"

export interface ProjectDetails {
  id: string                  // route param: /projects/:id
  title: string
  summary: string             // card text (truncated)
  description: string[]       // details-page paragraphs
  image: string
  shape?: "rect" | "oval"
  frameSrc?: string           // transparent PNG frame; omit if you have none
  hanging?: boolean
  layout?: ProjectLayout      // optional manual override of the gallery pattern
  github?: string
  liveUrl?: string
  demoVideo?: string          // .mp4/.webm file or a YouTube/Vimeo embed URL
  skills: string[]
}
