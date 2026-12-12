import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource-variable/open-sans"
import "@fontsource-variable/eb-garamond"
import "@fontsource/pinyon-script"
import "@fontsource/playball"
import "./index.css"
import App from "./App"
import { ThemeProvider } from "./theme/ThemeProvider"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
)
