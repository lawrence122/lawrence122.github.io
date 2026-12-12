// GitHub Pages has no server-side routing: opening /projects/thinkly directly would 404.
// Pages serves 404.html for unknown paths, so a copy of index.html lets the router take over.
import { copyFileSync, existsSync } from "node:fs"

if (!existsSync("dist/index.html")) throw new Error("dist/index.html not found: run vite build first")
copyFileSync("dist/index.html", "dist/404.html")
console.log("Created dist/404.html (SPA fallback for GitHub Pages)")
