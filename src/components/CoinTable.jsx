import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import CoinIcon from "./ui/CoinIcon";
import Sparkline from "./ui/Sparkline";
import TrendBadge from "./ui/TrendBadge";
import {
  formatCompactCurrency,
  formatPrice,
  toNumber,
} from "../utils/format";

const columns = [
  { key: "rank", label: "#", className: "w-12" },
  { key: "name", label: "Asset", className: "min-w-[190px]" },
  { key: "price", label: "Price", align: "right" },
  { key: "change", label: "24h", align: "right" },
  {
    key: "marketCap",
    label: "Market cap",
    align: "right",
    className: "hidden lg:table-cell",
  },
  {
    key: "volume",
    label: "24h volume",
    align: "right",
    className: "hidden xl:table-cell",
  },
  {
    key: "sparkline",
    label: "24h trend",
    align: "right",
    sortable: false,
    className: "hidden md:table-cell",
  },
];

const numericKeys = new Set(["rank", "price", "change", "marketCap", "volume"]);

function getSortValue(coin, key) {
  if (key === "name") return (coin.name || "").toLowerCase();
  if (key === "volume") return toNumber(coin["24hVolume"]);
  if (key === "change") return toNumber(coin.change);
  if (key === "marketCap") return toNumber(coin.marketCap);
  if (key === "price") return toNumber(coin.price);
  return toNumber(coin.rank);
}

export default function CoinTable({
  coins = [],
  limit,
  sortable = false,
  initialSort,
  caption = "Cryptocurrency market data",
}) {
  const navigate = useNavigate();
  const [sort, setSort] = useState(
    initialSort ||
      (sortable
        ? { key: "marketCap", direction: "desc" }
        : { key: "rank", direction: "asc" })
  );

  const visible = useMemo(() => {
    if (!sortable) return coins.slice(0, limit ?? coins.length);

    return [...coins]
      .sort((a, b) => {
        const aValue = getSortValue(a, sort.key);
        const bValue = getSortValue(b, sort.key);

        if (!numericKeys.has(sort.key)) {
          return sort.direction === "asc"
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }

        return sort.direction === "asc" ? aValue - bValue : bValue - aValue;
      })
      .slice(0, limit ?? coins.length);
  }, [coins, limit, sort, sortable]);

  if (!coins.length) return null;

  const toggleSort = (key) => {
    if (!sortable) return;

    setSort((current) => {
      if (current.key === key) {
        return {
          key,
          direction: current.direction === "asc" ? "desc" : "asc",
        };
      }

      return {
        key,
        direction: key === "rank" || key === "name" ? "asc" : "desc",
      };
    });
  };

  const openCoin = (uuid) => {
    navigate(`/crypto-details/${uuid}`);
  };

  return (
    <div>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[660px] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="sticky top-0 z-10 border-y border-line bg-paper">
              {columns.map((column) => {
                const active = sort.key === column.key;
                const canSort = sortable && column.sortable !== false;

                return (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={
                      active
                        ? sort.direction === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                    className={`whitespace-nowrap px-3 py-2.5 font-mono text-xs font-normal uppercase tracking-[0.12em] text-muted ${
                      column.align === "right" ? "text-right" : "text-left"
                    } ${column.className || ""}`}
                  >
                    {canSort ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(column.key)}
                        className={`inline-flex items-center gap-1 uppercase tracking-[0.12em] transition-colors hover:text-ink ${
                          active ? "text-ink" : ""
                        }`}
                      >
                        {column.label}
                        {active &&
                          (sort.direction === "asc" ? (
                            <FiChevronUp aria-hidden="true" size={12} />
                          ) : (
                            <FiChevronDown aria-hidden="true" size={12} />
                          ))}
                      </button>
                    ) : (
                      column.label
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visible.map((coin) => {
              const isUp = toNumber(coin.change) >= 0;

              return (
                <tr
                  key={coin.uuid}
                  tabIndex={0}
                  onClick={() => openCoin(coin.uuid)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openCoin(coin.uuid);
                    }
                  }}
                  aria-label={`View ${coin.name} details`}
                  className="group cursor-pointer border-b border-line/70 transition-colors hover:bg-surface focus-visible:bg-surface"
                >
                  <td className="py-3 pl-3 pr-2">
                    <span className="num text-xs text-muted">{coin.rank}</span>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <CoinIcon
                        src={coin.iconUrl}
                        symbol={coin.symbol}
                        size={30}
                      />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-ink">
                          {coin.name}
                        </p>
                        <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                          {coin.symbol}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-right">
                    <span className="num text-[13px] font-medium text-ink">
                      {formatPrice(coin.price)}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right">
                    <TrendBadge value={coin.change} />
                  </td>
                  <td className="hidden whitespace-nowrap px-3 py-3 text-right lg:table-cell">
                    <span className="num text-[13px] text-ink">
                      {formatCompactCurrency(coin.marketCap)}
                    </span>
                  </td>
                  <td className="hidden whitespace-nowrap px-3 py-3 text-right xl:table-cell">
                    <span className="num text-[13px] text-muted">
                      {formatCompactCurrency(coin["24hVolume"])}
                    </span>
                  </td>
                  <td className="hidden px-3 py-3 md:table-cell">
                    <div className="flex justify-end">
                      <Sparkline
                        values={coin.sparkline}
                        positive={isUp}
                        width={96}
                        height={28}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ul className="divide-y divide-line border-y border-line md:hidden">
        {visible.map((coin) => {
          const isUp = toNumber(coin.change) >= 0;

          return (
            <li key={coin.uuid}>
              <Link
                to={`/crypto-details/${coin.uuid}`}
                className="flex items-center gap-3 py-3 transition-colors hover:bg-surface"
              >
                <span className="w-6 shrink-0 num text-xs text-muted">
                  {coin.rank}
                </span>
                <CoinIcon src={coin.iconUrl} symbol={coin.symbol} size={30} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink">
                    {coin.name}
                  </span>
                  <span className="block font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    {coin.symbol}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block num text-sm text-ink">
                    {formatPrice(coin.price)}
                  </span>
                  <TrendBadge
                    value={coin.change}
                    showArrow={false}
                    className="justify-end text-xs"
                  />
                </span>
                <Sparkline
                  values={coin.sparkline}
                  positive={isUp}
                  width={50}
                  height={24}
                  className="hidden min-[420px]:block"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
