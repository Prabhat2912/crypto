export function Skeleton({ className = "", style }) {
  return (
    <div
      aria-hidden="true"
      style={style}
      className={`animate-pulse bg-line/70 ${className}`}
    />
  );
}

export function TableSkeleton({ rows = 8 }) {
  return (
    <div className="border-y border-line" aria-hidden="true">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 border-b border-line/70 px-3 py-4 last:border-b-0"
        >
          <Skeleton className="h-8 w-8 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="h-2.5 w-16" />
          </div>
          <Skeleton className="hidden h-3.5 w-24 sm:block" />
          <Skeleton className="h-3.5 w-16" />
          <Skeleton className="hidden h-8 w-24 md:block" />
        </div>
      ))}
    </div>
  );
}

export function StatsSkeleton({ items = 5 }) {
  return (
    <div className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: items }).map((_, index) => (
        <div key={index} className="bg-surface p-4 md:p-5">
          <Skeleton className="h-2.5 w-20" />
          <Skeleton className="mt-3 h-7 w-28" />
          <Skeleton className="mt-2 h-2.5 w-16" />
        </div>
      ))}
    </div>
  );
}

export function NewsSkeleton({ count = 3 }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="border border-line bg-surface">
          <Skeleton className="aspect-[16/9] w-full" />
          <div className="space-y-3 p-4">
            <Skeleton className="h-2.5 w-28" />
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-4/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div
      className="flex h-full min-h-[260px] items-end gap-2 px-2 pb-8 pt-6"
      aria-hidden="true"
    >
      {[38, 52, 44, 68, 58, 74, 62, 80, 70, 88, 76, 92].map(
        (height, index) => (
          <Skeleton
            key={index}
            className="flex-1"
            style={{ height: `${height}%` }}
          />
        )
      )}
    </div>
  );
}
