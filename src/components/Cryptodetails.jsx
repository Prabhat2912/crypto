import { lazy, Suspense, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiExternalLink,
  FiLink,
} from "react-icons/fi";
import HTMLReactParser from "html-react-parser";
import {
  useGetCryptoDetailsQuery,
  useGetCryptoHistoryQuery,
} from "../services/cryptoApi";
import CoinIcon from "./ui/CoinIcon";
import TrendBadge from "./ui/TrendBadge";
import ErrorState, { EmptyState } from "./ui/ErrorState";
import { ChartSkeleton, Skeleton } from "./ui/Skeleton";
import useDocumentTitle from "../hooks/useDocumentTitle";
import {
  formatCompactCurrency,
  formatNumber,
  formatPrice,
  formatSupply,
  formatTimestamp,
  toNumber,
} from "../utils/format";

const PriceChart = lazy(() => import("./PriceChart"));

const ranges = [
  { id: "24h", label: "24H", description: "24 hours" },
  { id: "7d", label: "7D", description: "7 days" },
  { id: "30d", label: "30D", description: "30 days" },
  { id: "1y", label: "1Y", description: "year" },
];

export default function Cryptodetails() {
  const { coinId } = useParams();
  const [timePeriod, setTimePeriod] = useState("24h");

  const {
    data: detailsData,
    isFetching: detailsFetching,
    isError: detailsError,
    refetch: refetchDetails,
  } = useGetCryptoDetailsQuery(coinId);

  const {
    data: historyData,
    isFetching: historyFetching,
    isError: historyError,
    refetch: refetchHistory,
  } = useGetCryptoHistoryQuery({ coinId, timePeriod });

  const coin = detailsData?.data?.coin;
  useDocumentTitle(
    coin ? `${coin.name} (${coin.symbol}) · Cryptoverse` : "Coin details · Cryptoverse"
  );

  const history = useMemo(() => {
    const list = historyData?.data?.history ?? [];

    return [...list]
      .reverse()
      .map(({ price, timestamp }) => ({
        price: toNumber(price),
        timestamp,
      }))
      .filter((point) => point.timestamp);
  }, [historyData]);

  const periodChange = toNumber(historyData?.data?.change);
  const activeRange =
    ranges.find((range) => range.id === timePeriod) ?? ranges[0];

  const stats = coin
    ? [
        {
          label: "Market cap",
          value: formatCompactCurrency(coin.marketCap),
        },
        {
          label: "Fully diluted cap",
          value: formatCompactCurrency(coin.fullyDilutedMarketCap),
        },
        {
          label: "24h volume",
          value: formatCompactCurrency(coin["24hVolume"]),
        },
        {
          label: "All-time high",
          value: formatPrice(coin.allTimeHigh?.price),
          hint: coin.allTimeHigh?.timestamp
            ? formatTimestamp(coin.allTimeHigh.timestamp)
            : null,
        },
        { label: "Rank", value: `#${formatNumber(coin.rank)}` },
        { label: "Markets", value: formatNumber(coin.numberOfMarkets) },
        { label: "Exchanges", value: formatNumber(coin.numberOfExchanges) },
        {
          label: "Circulating supply",
          value: formatSupply(coin.supply?.circulating, coin.symbol),
        },
        {
          label: "Total supply",
          value: formatSupply(coin.supply?.total, coin.symbol),
        },
        {
          label: "Max supply",
          value: formatSupply(coin.supply?.max, coin.symbol),
        },
        {
          label: "Supply verified",
          value: coin.supply?.confirmed ? "Yes" : "No",
        },
        {
          label: "Listed since",
          value: formatTimestamp(coin.listedAt),
        },
      ]
    : [];

  if (detailsError || (!coin && !detailsFetching)) {
    return (
      <div className="pb-4">
        <div className="pt-6 md:pt-8">
          <Link
            to="/crypto-currencies"
            className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-ink"
          >
            <FiArrowLeft aria-hidden="true" />
            All markets
          </Link>
        </div>
        <div className="mt-6">
          <ErrorState
            title="Couldn't load this asset"
            message="The coin request failed or this asset is no longer available. Head back to markets and try another."
            onRetry={refetchDetails}
            retrying={detailsFetching}
          />
        </div>
      </div>
    );
  }

  if (!coin) {
    return (
      <div className="pb-4">
        <div className="pt-6 md:pt-8">
          <Skeleton className="h-3 w-24" />
        </div>
        <div className="mt-6 flex items-start gap-4">
          <Skeleton className="h-14 w-14 rounded-full" />
          <div className="space-y-3">
            <Skeleton className="h-8 w-52" />
            <Skeleton className="h-10 w-64" />
          </div>
        </div>
        <Skeleton className="mt-6 h-[360px] w-full" />
        <div className="mt-6 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="bg-surface p-4">
              <Skeleton className="h-2.5 w-20" />
              <Skeleton className="mt-3 h-5 w-24" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="pb-4">
      <div className="pt-6 md:pt-8">
        <Link
          to="/crypto-currencies"
          className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-ink"
        >
          <FiArrowLeft aria-hidden="true" />
          All markets
        </Link>
      </div>

      <header className="mt-4 flex flex-col gap-6 border-b border-line pb-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <CoinIcon
            src={coin.iconUrl}
            symbol={coin.symbol}
            size={56}
            className="border border-line bg-surface p-2"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-semibold leading-none tracking-[-0.035em] text-ink md:text-[2.5rem]">
                {coin.name}
              </h1>
              <span className="border border-line bg-surface px-2 py-1 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                {coin.symbol}
              </span>
              <span className="border border-line bg-surface px-2 py-1 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                Rank #{coin.rank}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap items-end gap-x-3 gap-y-1">
              <span className="num text-4xl font-medium tracking-[-0.03em] text-ink md:text-5xl">
                {formatPrice(coin.price)}
              </span>
              <span className="mb-1 inline-flex items-center gap-2">
                <TrendBadge value={coin.change} className="text-sm md:text-base" />
                <span className="text-xs text-muted">24h</span>
              </span>
            </div>
          </div>
        </div>

        <a
          href={coin.coinrankingUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="btn btn-secondary shrink-0"
        >
          View on Coinranking
          <FiExternalLink aria-hidden="true" />
        </a>
      </header>

      <section
        aria-labelledby="history-heading"
        className="mt-6 border border-line bg-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 md:px-5">
          <div>
            <h2
              id="history-heading"
              className="text-base font-semibold tracking-[-0.02em] text-ink"
            >
              Price history
            </h2>
            <p className="mt-0.5 flex items-center gap-2 text-xs text-muted">
              <span className="font-mono">USD</span>
              <span aria-hidden="true">/</span>
              <TrendBadge value={periodChange} />
              <span>over {activeRange.description}</span>
            </p>
          </div>

          <div
            role="group"
            aria-label="Chart time range"
            className="flex items-center gap-1 border border-line bg-paper p-0.5"
          >
            {ranges.map((range) => {
              const active = range.id === timePeriod;

              return (
                <button
                  key={range.id}
                  type="button"
                  onClick={() => setTimePeriod(range.id)}
                  aria-pressed={active}
                  className={`h-8 px-3 font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "bg-ink text-paper"
                      : "text-muted hover:bg-surface hover:text-ink"
                  }`}
                >
                  {range.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-[300px] px-3 py-4 md:h-[380px] md:px-4">
          {historyFetching && !history.length ? (
            <ChartSkeleton />
          ) : historyError ? (
            <ErrorState
              title="Price history is unavailable"
              message="The history request failed. The live price above is still current."
              onRetry={refetchHistory}
              retrying={historyFetching}
              compact
              bare
            />
          ) : history.length ? (
            <Suspense fallback={<ChartSkeleton />}>
              <PriceChart
                key={timePeriod}
                points={history}
                positive={periodChange >= 0}
              />
            </Suspense>
          ) : (
            <EmptyState
              title="No price history for this range"
              message="Try a different time range."
              bare
            />
          )}
        </div>
      </section>

      <section className="mt-6" aria-labelledby="statistics-heading">
        <h2
          id="statistics-heading"
          className="text-xl font-semibold tracking-[-0.025em] text-ink"
        >
          Market statistics
        </h2>
        <dl className="mt-4 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
          {stats.map(({ label, value, hint }) => (
            <div key={label} className="m-0 bg-surface p-4">
              <dt className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                {label}
              </dt>
              <dd className="num m-0 mt-2 break-words text-[15px] font-medium text-ink">
                {value}
              </dd>
              {hint && (
                <dd className="m-0 mt-1 font-mono text-xs text-muted">
                  {hint}
                </dd>
              )}
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-10 grid gap-10 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section aria-labelledby="about-heading">
          <h2
            id="about-heading"
            className="text-xl font-semibold tracking-[-0.025em] text-ink"
          >
            About {coin.name}
          </h2>
          <div className="prose-crypto mt-4">
            {coin.description
              ? HTMLReactParser(coin.description)
              : `No description is available for ${coin.name} yet.`}
          </div>

          {coin.tags?.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Asset tags">
              {coin.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-line bg-surface px-2 py-1 font-mono text-xs uppercase tracking-[0.1em] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="links-heading">
          <h2
            id="links-heading"
            className="text-xl font-semibold tracking-[-0.025em] text-ink"
          >
            Links
          </h2>
          {coin.links?.length ? (
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {coin.links.map((link) => (
                <li key={`${link.type}-${link.url}`}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-3 py-2.5 text-sm"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <FiLink aria-hidden="true" className="shrink-0 text-muted" />
                      <span className="truncate text-ink transition-colors group-hover:text-up">
                        {link.name}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                      {link.type}
                      <FiExternalLink aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-muted">No links provided.</p>
          )}
        </section>
      </div>
    </div>
  );
}
