import { FiAlertTriangle, FiRefreshCw, FiSearch } from "react-icons/fi";

export default function ErrorState({
  title = "Couldn't load this data",
  message,
  onRetry,
  retrying = false,
  compact = false,
  bare = false,
}) {
  return (
    <div
      role="alert"
      className={`flex flex-col items-start gap-4 ${
        bare ? "" : "border border-line bg-surface"
      } ${compact ? "p-4" : bare ? "" : "p-6 md:p-8"}`}
    >
      <div className="flex items-start gap-3">
        <FiAlertTriangle
          aria-hidden="true"
          className="mt-1 shrink-0 text-clay"
        />
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.015em]">{title}</h2>
          {message && (
            <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-muted">
              {message}
            </p>
          )}
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          disabled={retrying}
          className="btn btn-primary"
        >
          <FiRefreshCw
            aria-hidden="true"
            className={retrying ? "animate-spin" : ""}
          />
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title = "Nothing here yet",
  message,
  action,
  icon: Icon = FiSearch,
  bare = false,
}) {
  return (
    <div
      className={`flex flex-col items-start gap-4 ${
        bare ? "" : "border border-dashed border-line bg-surface p-6 md:p-8"
      }`}
    >
      <div className="flex items-start gap-3">
        <Icon aria-hidden="true" className="mt-1 shrink-0 text-muted" />
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.015em]">{title}</h2>
          {message && (
            <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-muted">
              {message}
            </p>
          )}
        </div>
      </div>
      {action}
    </div>
  );
}
