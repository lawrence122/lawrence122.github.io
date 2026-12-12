export interface AboutProps {
  greeting: string
  intro: string
  maxChars?: number
  photo: string
  photoAlt: string
  callouts: [string, string, string]
  timeline: { when: string; title: string; text: string }[]
  focus: { title: string; text: string }[]
  skills: Record<string, string[]>
  hobbies: { title: string; text: string; icon: "fragrance" | "skate" }[]
}
