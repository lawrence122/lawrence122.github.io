import { z } from "zod"

/**
 * Single source of truth for all site content.
 * Types are inferred from these schemas, so a typo in a JSON file fails the
 * dev server / build with a readable message instead of breaking at runtime.
 */

export const layoutSchema = z.enum(["large", "small", "tall", "wide"])
export type ProjectLayout = z.infer<typeof layoutSchema>

export const projectSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1).max(300),          // card text (truncated in the UI)
  description: z.array(z.string().min(1)).min(1), // one entry per paragraph
  image: z.string().min(1),                      // "/projects/<id>/cover.jpg" (in /public) or a full URL
  imageAlt: z.string().optional(),
  shape: z.enum(["rect", "oval"]).default("rect"),
  frameSrc: z.string().optional(),               // transparent PNG ornate frame (optional)
  hanging: z.boolean().default(false),           // star + string above the frame
  layout: layoutSchema.optional(),               // override the automatic gallery pattern
  github: z.url().optional(),
  liveUrl: z.url().optional(),
  demoVideo: z.url().optional(),                 // .mp4/.webm, YouTube, Vimeo or Google Drive link
  skills: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),         // used by the filter on /projects
  date: z.string().optional(),                   // "2026-03" (sorting, future timeline)
  order: z.number().default(100),                // lower = earlier
  featured: z.boolean().default(false),          // shown on Home
  status: z.enum(["published", "draft"]).default("published"), // drafts only show in dev
})
export type Project = z.infer<typeof projectSchema> & { id: string } // id = file name

export const aboutSchema = z.object({
  greeting: z.string(),
  intro: z.array(z.string()).min(1),             // paragraphs
  maxChars: z.number().default(260),             // truncation on Home
  photo: z.string().default(""),
  photoAlt: z.string().default("Portrait"),
  callouts: z.tuple([z.string(), z.string(), z.string()]).optional(), // bracket captions around the portrait
  timeline: z.array(z.object({ when: z.string(), title: z.string(), text: z.string() })),
  focus: z.array(z.object({ title: z.string(), text: z.string() })),
  skills: z.record(z.string(), z.array(z.string())),
  hobbies: z.array(z.object({
    title: z.string(),
    text: z.string(),
    icon: z.enum(["fragrance", "skate"]),
  })),
})
export type About = z.infer<typeof aboutSchema>

export const siteSchema = z.object({
  name: z.string(),
  tagline: z.string(),
  description: z.string(),
})
export type Site = z.infer<typeof siteSchema>
