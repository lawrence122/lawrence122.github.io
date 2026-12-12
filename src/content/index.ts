import { z } from "zod"
import { aboutSchema, projectSchema, siteSchema, type Project } from "./schema"
import aboutRaw from "./about.json"
import siteRaw from "./site.json"

export type { About, Project, ProjectLayout, Site } from "./schema"

export const site = siteSchema.parse(siteRaw)
export const about = aboutSchema.parse(aboutRaw)

/**
 * Every file in ./projects/*.json is a project. The file name is its id and URL
 * (thinkly.json -> /projects/thinkly), so adding a project = adding one file.
 */
const files = import.meta.glob("./projects/*.json", { eager: true, import: "default" })

const loaded: Project[] = Object.entries(files).map(([path, raw]) => {
  const id = path.split("/").pop()!.replace(/\.json$/, "")
  const result = projectSchema.safeParse(raw)
  if (!result.success) {
    throw new Error(`Invalid project file "${id}.json":\n${z.prettifyError(result.error)}`)
  }
  return { id, ...result.data }
})

const isVisible = (p: Project) => p.status === "published" || import.meta.env.DEV

const byOrder = (a: Project, b: Project) =>
  a.order - b.order || (b.date ?? "").localeCompare(a.date ?? "") || a.title.localeCompare(b.title)

export const projects: Project[] = loaded.filter(isVisible).sort(byOrder)

export const allTags: string[] = [...new Set(projects.flatMap((p) => p.tags))].sort()

export const getProject = (id: string) => projects.find((p) => p.id === id)

/** Featured projects first, topped up with the rest, capped at `limit`. */
export const homeProjects = (limit = 3): Project[] => [
  ...projects.filter((p) => p.featured),
  ...projects.filter((p) => !p.featured),
].slice(0, limit)

export const getNeighbours = (id: string) => {
  const i = projects.findIndex((p) => p.id === id)
  return { prev: i > 0 ? projects[i - 1] : undefined, next: i >= 0 ? projects[i + 1] : undefined }
}
