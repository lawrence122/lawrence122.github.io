const KEY = "intro-played"

/** Play the perfume intro once per browser session, and never for reduced-motion users. */
export function shouldPlayIntro(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false
  try {
    return sessionStorage.getItem(KEY) !== "1"
  } catch {
    return true
  }
}

export function markIntroPlayed(): void {
  try {
    sessionStorage.setItem(KEY, "1")
  } catch {
    /* ignore */
  }
}
