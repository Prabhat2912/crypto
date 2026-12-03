import { useMemo, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { useGetCryptosQuery } from "../services/cryptoApi";
import PageHeader from "./ui/PageHeader";
import CoinTable from "./CoinTable";
import ErrorState, { EmptyState } from "./ui/ErrorState";
import { TableSkeleton } from "./ui/Skeleton";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { formatUpdatedAt, toNumber } from "../utils/format";

const filters = [
  { id: "all", label: "All" },
  { id: "gainers", label: "Gainers" },
  { id: "losers", label: "Losers" },
];

export default function Cryptocurrencies() {
  useDocumentTitle("Markets · Cryptoverse");

  const { data, isFetching, isError, refetch, fulfilledTimeStamp } =
    useGetCryptosQuery(100);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const coins = useMemo(() => data?.data?.coins ?? [], [data]);
  const counts = useMemo(
    () => ({
      all: coins.length,
      gainers: coins.filter((coin) => toNumber(coin.change) > 0).length,
      losers: coins.filter((coin) => toNumber(coin.change) < 0).length,
    }),
    [coins]
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return coins.filter((coin) => {
      const matchesQuery =
        !needle ||
        coin.name?.toLowerCase().includes(needle) ||
        coin.symbol?.toLowerCase().includes(needle);

      const change = toNumber(coin.change);
      const matchesFilter =
        filter === "all" ||
        (filter === "gainers" && change > 0) ||
        (filter === "losers" && change < 0);

      return matchesQuery && matchesFilter;
    });
  }, [coins, filter, query]);

  const clearFilters = () => {
    setQuery("");
    setFilter("all");
  };

  const header = (
    <PageHeader
      title="Markets"
      description="Search the top 100 assets, isolate the day's gainers and losers, and sort by the numbers that matter. Select a column heading to reorder."
      updatedAt={formatUpdatedAt(fulfilledTimeStamp)}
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
            title="Couldn't load the market list"
            message="The Coinranking request failed. Your filters are safe — retry to bring the list back."
            onRetry={refetch}
            retrying={isFetching}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="pb-4">
      {header}

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-sm">
          <FiSearch
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <label htmlFor="coin-search" className="sr-only">
            Search cryptocurrencies by name or symbol
          </label>
          <input
            id="coin-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or symbol"
            className="h-10 w-full border border-line bg-surface pl-9 pr-9 text-sm text-ink outline-none transition-colors focus:border-ink"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center text-muted transition-colors hover:text-ink"
            >
              <FiX aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter by 24 hour movement"
          className="flex flex-wrap items-center gap-2"
        >
          {filters.map(({ id, label }) => {
            const active = filter === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                aria-pressed={active}
                className={`inline-flex h-9 items-center gap-2 border px-3 text-xs font-medium transition-colors ${
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-surface text-muted hover:border-ink/30 hover:text-ink"
                }`}
              >
                {label}
                <span
                  className={`num text-xs ${
                    active ? "text-rail-muted" : "text-muted"
                  }`}
                >
                  {counts[id]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-3 font-mono text-xs text-muted" aria-live="polite">
        Showing {filtered.length} of {coins.length} assets
      </p>

      <div className="mt-2">
        {isFetching && !data ? (
          <TableSkeleton rows={10} />
        ) : filtered.length ? (
          <CoinTable
            coins={filtered}
            sortable
            initialSort={{ key: "marketCap", direction: "desc" }}
            caption="Cryptocurrency market list"
          />
        ) : (
          <EmptyState
            title="No assets match these filters"
            message="Try a shorter search, switch the movement filter, or clear everything to see the full list again."
            action={
              <button
                type="button"
                onClick={clearFilters}
                className="btn btn-secondary"
              >
                Clear filters
              </button>
            }
          />
        )}
      </div>
    </div>
  );
}
