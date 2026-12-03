import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { timeAgo } from "../../utils/format";

export default function NewsCard({ data, featured = false }) {
  const [imageFailed, setImageFailed] = useState(false);
  const { title, thumbnail, description, url, createdAt, source } = data;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      className={`group flex border border-line bg-surface transition-colors hover:border-ink/30 ${
        featured ? "flex-col md:flex-row" : "flex-col"
      }`}
    >
      <div
        className={`relative overflow-hidden bg-line/40 ${
          featured
            ? "aspect-[4/3] md:aspect-auto md:w-1/2 md:shrink-0"
            : "aspect-[16/9]"
        }`}
      >
        {thumbnail && !imageFailed ? (
          <img
            src={thumbnail}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-paper px-4 text-center">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {source || "CoinMarketCap"}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            <span className="text-xs text-muted">Market news</span>
          </div>
        )}
      </div>

      <div
        className={`flex flex-1 flex-col ${
          featured ? "justify-center p-5 md:p-8" : "p-4"
        }`}
      >
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
          <span>{source || "CoinMarketCap"}</span>
          <span aria-hidden="true">/</span>
          <time dateTime={createdAt}>{timeAgo(createdAt)}</time>
        </div>

        <h3
          className={`mt-2 text-balance font-semibold tracking-[-0.015em] text-ink ${
            featured ? "text-xl md:text-2xl md:leading-snug" : "text-[15px]"
          }`}
        >
          {title}
        </h3>

        {featured && description && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
            {description}
          </p>
        )}

        <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-up">
          Read story
          <FiArrowUpRight
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </a>
  );
}
