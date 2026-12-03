import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function RouteError() {
  const error = useRouteError();
  useDocumentTitle("Something went wrong · Cryptoverse");

  const title = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : "Something went wrong";
  const message = isRouteErrorResponse(error)
    ? error.data || "We couldn't open this page."
    : error?.message || "An unexpected error interrupted the page.";

  return (
    <div className="flex min-h-[72vh] flex-col items-start justify-center py-16">
      <p className="num text-sm text-muted">{isRouteErrorResponse(error) ? error.status : "Error"}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-ink md:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-muted md:text-[15px]">
        {message}
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="btn btn-primary"
        >
          Reload page
        </button>
        <Link to="/" className="btn btn-secondary">
          Back to overview
        </Link>
      </div>
    </div>
  );
}
