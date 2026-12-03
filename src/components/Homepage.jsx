import { useMemo } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useGetCryptosQuery } from "../services/cryptoApi";
import PageHeader from "./ui/PageHeader";
import SectionHeader from "./ui/SectionHeader";
import MarketTape from "./MarketTape";
import MarketBreadth from "./MarketBreadth";
import CoinTable from "./CoinTable";
import News from "./News";
import ErrorState from "./ui/ErrorState";
import {
  Skeleton,
  StatsSkeleton,
  TableSkeleton,
} from "./ui/Skeleton";
import useDocumentTitle from "../hooks/useDocumentTitle";
import {
  formatCompactCurrency,
  formatNumber,
  formatUpdatedAt,
  toNumber,
} from "../utils/format";

const toGlobalMarketCap = (value) => {
  const amount = toNumber(value);
  return amount > 0 && amount < 1_000_000 ? amount * 1_000_000_000 : amount;
};

export default function Homepage() {
  useDocumentTitle("Market overview · Cryptoverse");

  const { data, isFetching, isError, refetch, fulfilledTimeStamp } =
    useGetCryptosQuery(100);

  const stats = data?.data?.stats;
  const coins = useMemo(() => data?.data?.coins ?? [], [data]);
  const updatedAt = formatUpdatedAt(fulfilledTimeStamp);

  const statItems = stats
    ? [
        {
          label: "Market cap",
          value: formatCompactCurrency(toGlobalMarketCap(stats.totalMarketCap)),
          hint: "Total value tracked",
        },
        {
          label: "24h volume",
          value: formatCompactCurrency(stats.total24hVolume),
          hint: "Traded in the last day",
        },
        {
          label: "Assets",
          value: formatNumber(stats.total),
          hint: "Listed on Coinranking",
        },
        {
          label: "Exchanges",
          value: formatNumber(stats.totalExchanges),
          hint: "Venues tracked",
        },
        {
          label: "Markets",
          value: formatNumber(stats.totalMarkets),
          hint: "Active trading pairs",
        },
      ]
    : [];

  const header = (
    <PageHeader
      title="Market overview"
      description="A live read on prices, market breadth, and the stories moving crypto. Built for a quick check, not a trading terminal."
      updatedAt={updatedAt}
      onRefresh={refetch}
      refreshing={isFetching}
    />
  );

  if (isError) {
    return (
      <div className="pb-4">
        {header}
        <div className="mt-6">
          <ErrorState
            title="Market data is unavailable"
            message="Coinranking didn't respond. Check your connection and try again — the page will reload the latest prices."
            onRetry={refetch}
            retrying={isFetching}
          />
        </div>
      </div>
    );
  }

  if (isFetching && !data) {
    return (
      <div className="pb-4">
        {header}
        <div className="mt-6">
          <Skeleton className="h-[42px] w-full" />
        </div>
        <div className="mt-8">
          <StatsSkeleton items={5} />
        </div>
        <div className="mt-10">
          <Skeleton className="h-6 w-44" />
          <div className="mt-4">
            <TableSkeleton rows={8} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-4">
      {header}

      <MarketTape coins={coins} />

      {statItems.length > 0 && (
        <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
          {statItems.map(({ label, value, hint }) => (
            <div key={label} className="bg-surface p-4 md:p-5">
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {label}
              </dt>
              <dd className="num mt-2 text-2xl font-medium tracking-[-0.03em] text-ink md:text-[1.65rem]">
                {value}
              </dd>
              <dd className="m-0 mt-1.5 text-xs leading-snug text-muted">
                {hint}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <MarketBreadth coins={coins} />

      <section className="mt-10" aria-labelledby="top-assets-heading">
        <SectionHeader
          id="top-assets-heading"
          title="Top assets"
          description="The ten largest cryptocurrencies by market cap."
          action={
            <Link
              to="/crypto-currencies"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-up"
            >
              All markets
              <FiArrowRight aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-1">
          <CoinTable
            coins={coins.slice(0, 10)}
            caption="Top ten cryptocurrencies by market capitalization"
          />
        </div>
      </section>

      <News count={3} compact />
    </div>
  );
}
