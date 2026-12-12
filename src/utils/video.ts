export type VideoSource = { kind: "file" | "embed"; src: string }

/**
 * Turns a share link into something that can actually be embedded.
 * (Google Drive "/view" links and YouTube "watch" links refuse to load in an iframe.)
 */
export function toVideoSource(url: string): VideoSource {
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(url)) return { kind: "file", src: url }

  const drive = url.match(/drive\.google\.com\/file\/d\/([^/]+)/)
  if (drive) return { kind: "embed", src: `https://drive.google.com/file/d/${drive[1]}/preview` }

  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/)
  if (yt) return { kind: "embed", src: `https://www.youtube-nocookie.com/embed/${yt[1]}` }

  const vimeo = url.match(/vimeo\.com\/(\d+)/)
  if (vimeo) return { kind: "embed", src: `https://player.vimeo.com/video/${vimeo[1]}` }

  return { kind: "embed", src: url }
}
