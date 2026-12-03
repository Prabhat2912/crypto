import { FiExternalLink, FiInfo } from "react-icons/fi";
import { useGetExchangesQuery } from "../services/coinGeckoApi";
import PageHeader from "./ui/PageHeader";
import CoinIcon from "./ui/CoinIcon";
import ErrorState from "./ui/ErrorState";
import { TableSkeleton } from "./ui/Skeleton";
import useDocumentTitle from "../hooks/useDocumentTitle";
import {
  formatNumber,
  formatUpdatedAt,
  isNumeric,
} from "../utils/format";

function TrustScore({ value }) {
  if (!isNumeric(value)) return <span className="text-muted">—</span>;

  const score = Number(value);
  const tone = score >= 8 ? "text-up" : score >= 5 ? "text-ink" : "text-clay";

  return (
    <span className={`num text-sm ${tone}`}>
      {score}
      <span className="text-muted">/10</span>
    </span>
  );
}

export default function Exchanges() {
  useDocumentTitle("Exchanges · Cryptoverse");

  const { data, isLoading, isFetching, isError, refetch, fulfilledTimeStamp } =
    useGetExchangesQuery(20);
  const exchanges = data ?? [];
  const updatedAt = formatUpdatedAt(fulfilledTimeStamp);

  const header = (
    <PageHeader
      title="Exchanges"
      description="The venues where crypto changes hands, ranked by CoinGecko's trust score and 24-hour trading volume."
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
            title="Exchange data is unavailable"
            message="CoinGecko's public endpoint didn't respond. It can be rate-limited on busy days — try again in a moment."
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

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-line bg-surface px-4 py-3">
        <p className="flex items-center gap-2 text-xs text-muted">
          <FiInfo aria-hidden="true" />
          Exchange data via the CoinGecko public API. Ranked by trust score.
        </p>
        <a
          href="https://www.coingecko.com/en/exchanges"
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink transition-colors hover:text-up"
        >
          Browse all on CoinGecko
          <FiExternalLink aria-hidden="true" />
        </a>
      </div>

      {isLoading ? (
        <div className="mt-2">
          <TableSkeleton rows={10} />
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Top crypto exchanges by trust score
              </caption>
              <thead>
                <tr className="border-b border-line font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  <th scope="col" className="w-12 px-3 py-2.5 font-normal">
                    #
                  </th>
                  <th scope="col" className="min-w-[220px] px-3 py-2.5 font-normal">
                    Exchange
                  </th>
                  <th scope="col" className="px-3 py-2.5 font-normal">
                    Trust
                  </th>
                  <th scope="col" className="px-3 py-2.5 text-right font-normal">
                    24h volume
                  </th>
                  <th scope="col" className="px-3 py-2.5 font-normal">
                    Country
                  </th>
                  <th scope="col" className="px-3 py-2.5 text-right font-normal">
                    Since
                  </th>
                </tr>
              </thead>
              <tbody>
                {exchanges.map((exchange) => (
                  <tr
                    key={exchange.id}
                    className="border-b border-line/70 transition-colors hover:bg-surface"
                  >
                    <td className="px-3 py-3">
                      <span className="num text-xs text-muted">
                        {exchange.trust_score_rank}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <a
                        href={exchange.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group inline-flex items-center gap-3"
                      >
                        <CoinIcon
                          src={exchange.image}
                          symbol={exchange.name}
                          size={28}
                        />
                        <span className="font-medium text-ink group-hover:underline group-hover:underline-offset-2">
                          {exchange.name}
                        </span>
                        <FiExternalLink
                          aria-hidden="true"
                          className="text-xs text-muted transition-colors group-hover:text-ink"
                        />
                      </a>
                    </td>
                    <td className="px-3 py-3">
                      <TrustScore value={exchange.trust_score} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-right">
                      <span className="num text-[13px] text-ink">
                        {formatNumber(exchange.trade_volume_24h_btc)}
                      </span>
                      <span className="ml-1 font-mono text-xs uppercase text-muted">
                        BTC
                      </span>
                    </td>
                    <td className="px-3 py-3 text-[13px] text-muted">
                      {exchange.country || "—"}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-right">
                      <span className="num text-[13px] text-muted">
                        {exchange.year_established || "—"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="divide-y divide-line border-y border-line md:hidden">
            {exchanges.map((exchange) => (
              <li key={exchange.id}>
                <a
                  href={exchange.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-3 py-3"
                >
                  <span className="w-6 shrink-0 num text-xs text-muted">
                    {exchange.trust_score_rank}
                  </span>
                  <CoinIcon
                    src={exchange.image}
                    symbol={exchange.name}
                    size={30}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink">
                      {exchange.name}
                    </span>
                    <span className="block text-xs text-muted">
                      {exchange.country || "Global"} · Trust{" "}
                      {exchange.trust_score ?? "—"}/10
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block num text-xs text-ink">
                      {formatNumber(exchange.trade_volume_24h_btc)}
                    </span>
                    <span className="block font-mono text-xs uppercase text-muted">
                      BTC 24h
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
