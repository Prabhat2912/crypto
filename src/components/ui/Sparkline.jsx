import { useId, useMemo } from "react";
import { isNumeric, toNumber } from "../../utils/format";

export default function Sparkline({
  values = [],
  width = 104,
  height = 32,
  positive,
  className = "",
}) {
  const gradientId = useId().replace(/[:]/g, "");

  const points = useMemo(
    () =>
      values
        .filter(isNumeric)
        .map(toNumber)
        .filter(Number.isFinite),
    [values]
  );

  if (points.length < 2) {
    return <span className="text-xs text-muted">—</span>;
  }

  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const step = width / (points.length - 1);
  const padding = 2;

  const coordinates = points.map((value, index) => {
    const x = index * step;
    const y =
      height - padding - ((value - min) / range) * (height - padding * 2);
    return [x, y];
  });

  const line = coordinates
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`)
    .join(" ");

  const area = `${line} L${width},${height} L0,${height} Z`;
  const isUp = positive ?? points[points.length - 1] >= points[0];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`${isUp ? "text-up" : "text-down"} ${className}`}
      style={{ width, height }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradientId})`} />
      <path
        d={line}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
