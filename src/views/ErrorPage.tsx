import { isRouteErrorResponse, useNavigate, useRouteError } from "react-router-dom"
import Star from "../components/decor/Stars"
import UnderlinedLink from "../components/layout/UnderlinedLink"

const btn = "rounded-full border border-copper px-6 py-2 text-sm transition-colors hover:bg-copper hover:text-cocoa"

const ErrorPage = () => {
  const navigate = useNavigate()
  const error = useRouteError()
  const notFound = !error || (isRouteErrorResponse(error) && error.status === 404)
  const canGoBack = (window.history.state?.idx ?? 0) > 0 // history idx = 0 on new tab, back leaves site

  return (
    <section className="flex min-h-[70vh] items-center justify-center p-8">
      <div className="flex w-full max-w-2xl flex-col items-center gap-8 text-center">
        <div className="relative select-none">
          <span className="text-[10rem] font-bold leading-none tracking-tighter text-copper/15">
            {notFound ? "404" : "Oops"}
          </span>
          <span className="absolute inset-0 flex items-center justify-center font-script text-6xl text-copper">
            Oh nooo
          </span>
          <Star size={36} tone="bright" className="absolute -right-2 top-4 size-9" />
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

        <div className="flex flex-col gap-3 sm:flex-row">
          <UnderlinedLink key={"error_home"} link={"/"} text="Home" />
          <button type="button" className={btn}
            onClick={() => (canGoBack ? navigate(-1) : navigate("/"))}
          >
            Back
          </button>
        </div>
      </div>
    </section>
  )
}

export default ErrorPage
