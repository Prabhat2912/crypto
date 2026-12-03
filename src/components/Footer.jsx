import { FiExternalLink } from "react-icons/fi";

const sources = [
  { label: "Coinranking", href: "https://coinranking.com" },
  { label: "CoinMarketCap", href: "https://coinmarketcap.com/headlines/" },
  { label: "CoinDesk", href: "https://www.coindesk.com" },
  { label: "CoinGecko", href: "https://www.coingecko.com" },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line py-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-muted">
          <img
            src="/logo.png"
            alt=""
            width={20}
            height={20}
            className="h-5 w-5 object-contain opacity-80"
          />
          Cryptoverse — a calmer view of a noisy market.
        </p>
        <nav
          aria-label="Data sources"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted"
        >
          {sources.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              {label}
              <FiExternalLink aria-hidden="true" className="text-xs" />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
