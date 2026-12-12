export type ProjectLayout = "large" | "small" | "tall" | "wide"

export interface Project {
  id: number
  title: string
  description: string
  image: string
  href?: string
}

export type Project2 = {
  slug: string;               // used in the URL: /projects/:slug
  title: string;
  summary: string;            // card text (truncated)
  description: string[];      // detail page paragraphs
  image: string;
  shape?: "rect" | "oval";
  hanging?: boolean;
  github?: string;
  liveUrl?: string;
  demoVideo?: string;         // .mp4 URL or YouTube/Vimeo embed URL
  skills: string[];
}