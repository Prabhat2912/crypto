const currency2 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const currency4 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 4,
});

const compactCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 2,
});

const compactNumber = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 2,
});

const number0 = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

const number2 = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

const relativeTime = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

export const isNumeric = (value) =>
  value !== null &&
  value !== undefined &&
  value !== "" &&
  Number.isFinite(Number(value));

export const toNumber = (value) => (isNumeric(value) ? Number(value) : 0);

export function formatPrice(value) {
  if (!isNumeric(value)) return "—";

  const n = Number(value);
  const abs = Math.abs(n);

  if (abs === 0) return "$0.00";
  if (abs >= 1) return currency2.format(n);
  if (abs >= 0.01) return currency4.format(n);

  const decimals = Math.min(12, Math.max(4, Math.ceil(-Math.log10(abs)) + 3));
  return `$${n.toFixed(decimals)}`;
}

export function formatCompactCurrency(value) {
  if (!isNumeric(value)) return "—";
  return compactCurrency.format(Number(value));
}

export function formatCompactNumber(value) {
  if (!isNumeric(value)) return "—";
  return compactNumber.format(Number(value));
}

export function formatNumber(value, { decimals = 0 } = {}) {
  if (!isNumeric(value)) return "—";
  return (decimals === 0 ? number0 : number2).format(Number(value));
}

export function formatPercent(value, { decimals = 2, withSign = true } = {}) {
  if (!isNumeric(value)) return "—";
  const n = Number(value);
  const sign = withSign && n > 0 ? "+" : "";
  return `${sign}${n.toFixed(decimals)}%`;
}

export function formatSupply(value, symbol) {
  if (!isNumeric(value)) return "—";
  const amount = number0.format(Number(value));
  return symbol ? `${amount} ${symbol}` : amount;
}

export function changeDirection(value) {
  if (!isNumeric(value)) return "flat";
  const n = Number(value);
  if (n > 0) return "up";
  if (n < 0) return "down";
  return "flat";
}

export function formatTimestamp(seconds) {
  if (!isNumeric(seconds)) return "—";
  const timestamp = Number(seconds) * 1000;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(timestamp));
}

export function formatUpdatedAt(milliseconds) {
  if (!milliseconds) return null;
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(new Date(milliseconds));
}

export function timeAgo(input) {
  if (!input) return "";

  const date = input instanceof Date ? input : new Date(input);
  const diff = (date.getTime() - Date.now()) / 1000;

  if (!Number.isFinite(diff)) return "";

  const abs = Math.abs(diff);
  const units = [
    ["year", 31_536_000],
    ["month", 2_592_000],
    ["week", 604_800],
    ["day", 86_400],
    ["hour", 3_600],
    ["minute", 60],
  ];

  if (abs < 60) return "just now";

  for (const [unit, seconds] of units) {
    if (abs >= seconds) {
      const value = Math.floor(abs / seconds);
      return relativeTime.format(diff < 0 ? -value : value, unit);
    }
  }

  return "just now";
}

export function truncate(value, length = 160) {
  if (!value) return "";
  if (value.length <= length) return value;
  return `${value.slice(0, length).trimEnd()}…`;
}
