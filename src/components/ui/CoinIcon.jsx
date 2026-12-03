import { useState } from "react";

export default function CoinIcon({
  src,
  symbol = "",
  size = 32,
  className = "",
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-forest/10 font-mono font-medium text-forest ${className}`}
        style={{ width: size, height: size, fontSize: Math.max(10, size * 0.3) }}
      >
        {symbol.slice(0, 2)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-full object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
