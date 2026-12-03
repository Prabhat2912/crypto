import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found · Cryptoverse");

  return (
    <div className="flex min-h-[72vh] flex-col items-start justify-center py-16">
      <p className="num text-sm text-muted">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-ink md:text-5xl">
        This page is off the charts.
      </h1>
      <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-muted md:text-[15px]">
        The address you followed doesn&apos;t exist. The market is still live —
        start from the overview or jump into the full asset list.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-primary">
          Back to overview
        </Link>
        <Link to="/crypto-currencies" className="btn btn-secondary">
          Browse markets
        </Link>
      </div>
    </div>
  );
}
