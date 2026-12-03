import { Link } from "react-router-dom";
import CoinIcon from "./ui/CoinIcon";
import TrendBadge from "./ui/TrendBadge";
import { formatPrice, toNumber } from "../utils/format";

function MoverList({ title, items }) {
  return (
    <div className="min-w-0">
      <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
        {title}
      </h3>
      {items.length ? (
        <ul className="mt-2">
          {items.map((coin) => (
            <li key={coin.uuid} className="border-b border-line/70 last:border-b-0">
              <Link
                to={`/crypto-details/${coin.uuid}`}
                className="group flex items-center gap-3 py-2.5"
              >
                <CoinIcon src={coin.iconUrl} symbol={coin.symbol} size={26} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink">
                    {coin.name}
                  </span>
                  <span className="block font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    {coin.symbol}
                  </span>
                </span>
                <span className="num hidden text-xs text-muted sm:block">
                  {formatPrice(coin.price)}
                </span>
                <TrendBadge value={coin.change} />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-muted">No movement in this group.</p>
      )}
    </div>
  );
}

export default function MarketBreadth({ coins = [] }) {
  if (!coins.length) return null;

  const gainers = coins.filter((coin) => toNumber(coin.change) > 0);
  const losers = coins.filter((coin) => toNumber(coin.change) < 0);
  const flat = coins.length - gainers.length - losers.length;
  const advancingPct = Math.round((gainers.length / coins.length) * 100);
  const decliningPct = Math.round((losers.length / coins.length) * 100);

  const topGainers = [...gainers]
    .sort((a, b) => toNumber(b.change) - toNumber(a.change))
    .slice(0, 3);
  const topLosers = [...losers]
    .sort((a, b) => toNumber(a.change) - toNumber(b.change))
    .slice(0, 3);

  return (
    <section
      aria-labelledby="breadth-heading"
      className="mt-6 border border-line bg-surface p-5 md:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <h2
            id="breadth-heading"
            className="text-xl font-semibold tracking-[-0.025em] text-ink"
          >
            Market breadth
          </h2>
          <p className="mt-1 max-w-[52ch] text-sm text-muted">
            How the top {coins.length} assets are moving over the last 24 hours.
          </p>
        </div>
        <p className="num text-3xl font-medium leading-none text-ink">
          {advancingPct}%
          <span className="ml-2 font-sans text-sm font-normal text-muted">
            advancing
          </span>
        </p>
      </div>

      <div
        role="img"
        aria-label={`${gainers.length} advancing, ${losers.length} declining, ${flat} flat`}
        className="mt-5 flex h-2.5 w-full overflow-hidden bg-line"
      >
        <div className="h-full bg-up" style={{ width: `${advancingPct}%` }} />
        <div className="h-full bg-down" style={{ width: `${decliningPct}%` }} />
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-up">{gainers.length} advancing</span>
        <span className="text-muted">{flat} flat</span>
        <span className="text-down">{losers.length} declining</span>
      </div>

      <div className="mt-6 grid gap-6 border-t border-line pt-5 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-line">
        <div className="lg:pr-6">
          <MoverList title="Strongest 24h" items={topGainers} />
        </div>
        <div className="lg:pl-6">
          <MoverList title="Weakest 24h" items={topLosers} />
        </div>
      </div>
    </section>
  );
}
