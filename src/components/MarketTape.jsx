import { Link } from "react-router-dom";
import TrendBadge from "./ui/TrendBadge";
import { formatPrice } from "../utils/format";

export default function MarketTape({ coins = [] }) {
  if (!coins.length) return null;

  const items = coins.slice(0, 10);

  return (
    <section
      aria-label="Live market tape"
      className="mt-6 flex overflow-hidden border border-line bg-surface"
    >
      <div className="flex shrink-0 items-center gap-2 border-r border-line bg-forest px-4 py-3 text-paper">
        <span aria-hidden="true" className="live-dot h-1.5 w-1.5 bg-lime" />
        <span className="font-mono text-xs uppercase tracking-[0.16em]">
          Live tape
        </span>
      </div>

      <div className="tape-window min-w-0 flex-1 overflow-x-auto overscroll-x-contain">
        <div className="flex w-max items-stretch" role="list">
          {items.map((coin) => (
            <Link
              key={coin.uuid}
              to={`/crypto-details/${coin.uuid}`}
              role="listitem"
              className="flex shrink-0 items-center gap-2 border-r border-line px-4 py-3 text-xs transition-colors hover:bg-paper"
            >
              <span className="font-semibold text-ink">{coin.symbol}</span>
              <span className="num text-muted">{formatPrice(coin.price)}</span>
              <TrendBadge value={coin.change} showArrow={false} />
            </Link>
          ))}
        </div>
      </div>

      <Link
        to="/crypto-currencies"
        className="hidden shrink-0 items-center border-l border-line px-4 font-mono text-xs uppercase tracking-[0.12em] text-muted transition-colors hover:bg-paper hover:text-ink sm:flex"
      >
        All markets
      </Link>
    </section>
  );
}
