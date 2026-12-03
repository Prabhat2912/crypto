import { FiArrowDownRight, FiArrowUpRight, FiMinus } from "react-icons/fi";
import { changeDirection, formatPercent, isNumeric } from "../../utils/format";

export default function TrendBadge({
  value,
  showArrow = true,
  className = "",
}) {
  const direction = changeDirection(value);
  const Icon =
    direction === "up"
      ? FiArrowUpRight
      : direction === "down"
        ? FiArrowDownRight
        : FiMinus;

  const tone =
    direction === "up"
      ? "text-up"
      : direction === "down"
        ? "text-down"
        : "text-muted";

  return (
    <span
      className={`inline-flex items-center gap-0.5 font-mono text-xs tabular-nums ${tone} ${className}`}
    >
      {showArrow && <Icon aria-hidden="true" className="shrink-0" />}
      {isNumeric(value) ? formatPercent(value) : "—"}
    </span>
  );
}
