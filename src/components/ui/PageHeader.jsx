import { FiRefreshCw } from "react-icons/fi";

export default function PageHeader({
  title,
  description,
  updatedAt,
  onRefresh,
  refreshing = false,
  actions,
}) {
  return (
    <header className="flex flex-col gap-5 border-b border-line pb-6 pt-6 md:flex-row md:items-end md:justify-between md:pt-8">
      <div className="min-w-0">
        <h1 className="text-3xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink md:text-[2.75rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted md:text-[15px]">
            {description}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {updatedAt && (
          <p className="num text-xs text-muted">
            Updated {updatedAt}
          </p>
        )}
        {actions}
        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            disabled={refreshing}
            aria-label="Refresh live market data"
            className="btn btn-secondary px-3.5"
          >
            <FiRefreshCw
              aria-hidden="true"
              className={refreshing ? "animate-spin" : ""}
            />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        )}
      </div>
    </header>
  );
}
