export const truncate = (text: string, max: number): string => {
  const t = text.replace(/\s+/g, " ").trim()
  return t.length <= max ? t : t.slice(0, max).replace(/\s+\S*$/, "").trimEnd() + "..."
}