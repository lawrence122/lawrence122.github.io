import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import HomePage from './views/HomePage'
import PageLayout from './components/layout/PageLayout'
import AboutPage from './views/AboutPage'
import ErrorPage from './views/ErrorPage'
import Projects from './views/ProjectsPage'
import ProjectDetailsPage from './components/projects/ProjectDetailsPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <PageLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'projects', element: <Projects /> },
      { path: "/projects/:id", element: <ProjectDetailsPage /> },
      { path: "*", element: <ErrorPage /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
