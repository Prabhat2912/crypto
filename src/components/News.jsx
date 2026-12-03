import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiFileText, FiSearch, FiX } from "react-icons/fi";
import { useGetCryptoNewsQuery } from "../services/cryptoNewsApi";
import NewsCard from "./Cards/NewsCard";
import PageHeader from "./ui/PageHeader";
import SectionHeader from "./ui/SectionHeader";
import ErrorState, { EmptyState } from "./ui/ErrorState";
import { NewsSkeleton } from "./ui/Skeleton";
import useDocumentTitle from "../hooks/useDocumentTitle";
import {
  formatUpdatedAt,
  timeAgo,
} from "../utils/format";

export default function News({ count, compact = false }) {
  const { data, isLoading, isFetching, isError, refetch, fulfilledTimeStamp } =
    useGetCryptoNewsQuery(undefined, { pollingInterval: 5 * 60 * 1000 });
  const [query, setQuery] = useState("");

  useDocumentTitle(compact ? null : "Crypto news · Cryptoverse");

  const stories = useMemo(() => {
    const list = data?.stories ?? [];

    return [...list].sort((a, b) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return bTime - aTime;
    });
  }, [data]);
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return stories;

    return stories.filter(
      (story) =>
        story.title?.toLowerCase().includes(needle) ||
        story.description?.toLowerCase().includes(needle)
    );
  }, [query, stories]);

  const shown = compact ? filtered.slice(0, count || 3) : filtered;
  const updatedLabel = formatUpdatedAt(fulfilledTimeStamp);

  const header = compact ? (
    <SectionHeader
      id="news-heading"
      title="Latest headlines"
      description="What the crypto market is reading right now."
      action={
        <Link
          to="/news"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-up"
        >
          All news
          <FiArrowRight aria-hidden="true" />
        </Link>
      }
    />
  ) : (
    <PageHeader
      title="Crypto news"
      description="Live headlines from across the crypto press, kept in one calm place. Search by topic, coin, or company."
      updatedAt={updatedLabel}
      onRefresh={refetch}
      refreshing={isFetching}
    />
  );

  const wrapperClass = compact ? "mt-10" : "";

  if (isLoading) {
    return (
      <section className={wrapperClass} aria-label="Crypto news">
        {header}
        <div className="mt-6">
          <NewsSkeleton count={compact ? Math.min(count || 3, 3) : 6} />
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className={wrapperClass} aria-label="Crypto news">
        {header}
        <div className="mt-6">
          <ErrorState
            title="The news feed is unavailable"
            message="We couldn't reach a news source. Your market data is unaffected — try the feed again."
            onRetry={refetch}
            retrying={isFetching}
          />
        </div>
      </section>
    );
  }

  return (
    <section className={wrapperClass} aria-labelledby={compact ? "news-heading" : undefined}>
      {header}

      {!compact && (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-sm">
            <FiSearch
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <label htmlFor="news-search" className="sr-only">
              Search crypto news
            </label>
            <input
              id="news-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search headlines"
              className="h-10 w-full border border-line bg-surface pl-9 pr-9 text-sm text-ink outline-none transition-colors focus:border-ink"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear news search"
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center text-muted transition-colors hover:text-ink"
              >
                <FiX aria-hidden="true" />
              </button>
            )}
          </div>
          <p className="num text-xs text-muted" aria-live="polite">
            {shown.length} {shown.length === 1 ? "story" : "stories"}
            {query ? ` matching “${query}”` : ""}
          </p>
        </div>
      )}

      {!compact && shown.length > 0 && (
        <div className="mt-8 border-t border-line pt-5">
          <h2 className="text-xl font-semibold tracking-[-0.025em] text-ink">
            Latest stories
          </h2>
        </div>
      )}

      {!shown.length ? (
        <div className="mt-6">
          <EmptyState
            icon={FiFileText}
            title="No stories match that search"
            message="Try a broader topic, a coin ticker, or clear the search to see the full feed."
            action={
              <button
                type="button"
                onClick={() => setQuery("")}
                className="btn btn-secondary"
              >
                Clear search
              </button>
            }
          />
        </div>
      ) : compact ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((story) => (
            <NewsCard key={story.id} data={story} />
          ))}
        </div>
      ) : (
        <div className="mt-5">
          <NewsCard data={shown[0]} featured />
          {shown.length > 1 && (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shown.slice(1).map((story) => (
                <NewsCard key={story.id} data={story} />
              ))}
            </div>
          )}
        </div>
      )}

      {compact && stories.length > (count || 3) && (
        <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
          <span>Updated {timeAgo(fulfilledTimeStamp)}</span>
          <Link to="/news" className="font-medium text-ink hover:text-up">
            Read the full feed
          </Link>
        </div>
      )}
    </section>
  );
}
