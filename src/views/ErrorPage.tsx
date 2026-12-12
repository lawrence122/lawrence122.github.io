import { isRouteErrorResponse, useNavigate, useRouteError } from "react-router"
import { Star } from "../components/decor/Icons"
import UnderlinedLink from "../components/layout/UnderlinedLink"
import { Sparkles } from "lucide-react"

const ErrorPage = () => {
  const navigate = useNavigate()
  const error = useRouteError()
  const notFound = !error || (isRouteErrorResponse(error) && error.status === 404)
  const canGoBack = (window.history.state?.idx ?? 0) > 0 // history idx = 0 on new tab, back leaves site

  return (
    <section className="flex min-h-[70vh] items-center justify-center p-8">
      <title>{notFound ? "Page not found" : "Something went wrong"}</title>
      <div className="flex w-full max-w-2xl flex-col items-center gap-8 text-center">
        <div className="relative select-none" aria-hidden="true">
          <span className="text-[10rem] font-bold leading-none tracking-tighter text-copper/15">
            {notFound ? "404" : "Oops"}
          </span>
          <span className="absolute inset-0 flex items-center justify-center font-script text-6xl text-copper">
            Oh nooo
          </span>
          <Star tone="bright" className="absolute -right-2 top-4 size-9" />
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-semibold">{notFound ? "Page not found" : "Something went wrong"}</h1>
          <p className="mx-auto max-w-md leading-relaxed opacity-80">
            {notFound
              ? "The page you're looking for doesn't exist or may have been moved."
              : "An unexpected error happened while loading this page."}{" "}
            Head back home and try again.
          </p>
        </div>

        <div className="h-px w-16 bg-copper/50" />

        <div className="flex flex-col gap-5 sm:flex-row">
          <button type="button" className="group inline-flex flex-col font-serif text-sm"
            onClick={() => (canGoBack ? navigate(-1) : navigate("/"))}
          >
            Back
            <span className="relative mt-0.5 flex items-center" aria-hidden="true">
              <Sparkles className="absolute -left-5 -top-3 size-5 text-copper opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 dark:text-gray-orange" />
              <span className="absolute h-[2.5px] w-full origin-right scale-x-0 rounded-2xl bg-copper transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100 dark:bg-gray-orange" />
            </span>
          </button>
          <UnderlinedLink key={"error_home"} link={"/"} text="Home" />
        </div>
      </div>
    </section>
  )
}

export default ErrorPage
