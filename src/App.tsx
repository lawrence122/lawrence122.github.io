import { useCallback, useState } from "react"
import { createBrowserRouter, RouterProvider } from "react-router"
import PageLayout from "./components/layout/PageLayout"
import Preloader from "./components/preloader/Preloader"
import { site } from "./content"
import ErrorPage from "./views/ErrorPage"
import ProjectDetailsPage from "./views/ProjectDetailsPage"
import ProjectsPage from "./views/ProjectsPage"
import { markIntroPlayed, shouldPlayIntro } from "./utils/intro"
import AboutPage from "./views/AboutPage"
import HomePage from "./views/HomePage"

const router = createBrowserRouter([
  {
    path: '/',
    element: <PageLayout />,
    errorElement: <ErrorPage />, // pathless route renders errors
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: "/projects/:id", element: <ProjectDetailsPage /> },
      { path: "*", element: <ErrorPage /> },
    ],
  },
])

export default function App() {
  const [intro, setIntro] = useState(shouldPlayIntro)
  const finishIntro = useCallback(() => {
    markIntroPlayed()
    setIntro(false)
  }, [])

  return (
    <>
      <div inert={intro}>
        <RouterProvider router={router} />
      </div>
      {intro && <Preloader name={site.name} tagline={site.tagline} onDone={finishIntro} />}
    </>
  )
}