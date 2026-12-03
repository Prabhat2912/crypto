export default function SectionHeader({ title, description, action, id }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-3">
      <div>
        <h2
          id={id}
          className="text-xl font-semibold tracking-[-0.025em] text-ink"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-muted">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
