# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People tracking the crypto market: investors, traders, and crypto-curious users who want a fast read on prices, top coins, market movers, and current news. They check the app in short, repeat sessions on desktop and mobile. (Confirmed with the project owner.)

## Product Purpose

Cryptoverse is a live crypto market dashboard. It makes the state of the market legible at a glance and lets users drill into any coin for price history, market statistics, supply, description, and links. Success means a user can answer "how is the market doing, and what changed?" in seconds and inspect a coin without friction. (Confirmed: market tracker; full redesign plus features.)

## Positioning

A focused, calm market desk rather than a trading terminal: the whole market overview, movers, and coin research in one scannable place, powered by Coinranking, CoinMarketCap, and CoinGecko data.

## Operating Context

Users arrive knowing the asset names and want numbers they can trust. Sessions are short and repeated. Network conditions vary; API calls can fail or rate-limit. Data is live and changes between visits. Desktop is primary, but mobile must remain fully usable.

## Capabilities and Constraints

- Live global market stats and a coin list from the Coinranking API (`/coins`), with price, market cap, 24h change, rank, sparkline, and icon.
- Coin detail from `/coin/:uuid`, including price, rank, market cap, all-time high, markets, exchanges, supply, description, and links.
- Coin price history from `/coin/:uuid/history` (new feature in this pass).
- Crypto news from CoinMarketCap's public content feed (title, description, thumbnail, timestamp, source, URL), with CoinDesk, Cointelegraph, and Decrypt RSS fallbacks.
- The Coinranking `/exchanges` endpoint is disabled on the current free subscription; the Exchanges area uses CoinGecko instead and communicates its source honestly.
- API credentials live in `.env`; the current free tier can rate-limit. Loading, error, and retry states are required.
- Stack: React 18, Vite, Tailwind CSS, Redux Toolkit Query, React Router, react-icons. Do not add a heavy UI framework.

## Brand Commitments

The product name is Cryptoverse; the existing logo assets are `public/cryptocurrency.png` and `public/logo.png`. Keep the name. The visual identity itself is open to replacement in this pass. (Confirmed: full redesign.)

## Evidence on Hand

Real API responses verified on 2026-12-03 for coins, global stats, coin history, exchanges, and news. No invented testimonials, customers, or benchmarks. Coin names, prices, and news come from the live APIs (or clearly labeled sample data if an API fails).

## Product Principles

1. Market state first: prices, direction, and magnitude beat decoration.
2. Numbers are the interface; typography and alignment must make them comparable.
3. Every claim is live data or clearly labeled fallback.
4. Fast repeated use: no waiting through choreography, no dead ends.
5. Honest states: loading, error, empty, and unavailable are designed, not hidden.

## Accessibility & Inclusion

WCAG AA contrast for text and data; keyboard-operable navigation, search, sorting, and links; visible focus; semantic tables and headings; reduced-motion support; color never the only signal for price direction.
