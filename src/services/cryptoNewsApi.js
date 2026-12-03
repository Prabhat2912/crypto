import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const RSS_API_URL = "https://api.rss2json.com/v1/api.json";
const REQUEST_TIMEOUT = 12000;

const feeds = [
  {
    source: "CoinDesk",
    url: "https://www.coindesk.com/arc/outboundfeeds/rss/",
  },
  {
    source: "Cointelegraph",
    url: "https://cointelegraph.com/rss",
  },
  {
    source: "Decrypt",
    url: "https://decrypt.co/feed",
  },
];

function cleanText(value = "") {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function toIsoDate(value) {
  if (!value) return null;

  const normalized = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(value)
    ? `${value.replace(" ", "T")}Z`
    : value;
  const date = new Date(normalized);

  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function findImage(item) {
  if (item.thumbnail) return item.thumbnail;
  if (item.enclosure?.link) return item.enclosure.link;

  const html = item.content || item.description || "";
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);

  return match?.[1] || null;
}

async function requestJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

function normalizeNews(payload, source) {
  const items = Array.isArray(payload?.items) ? payload.items : [];

  return items
    .filter((item) => item?.title && item?.link)
    .map((item, index) => {
      const description = cleanText(item.description || item.content || "");

      return {
        id: item.guid || item.link || `${source}-${index}`,
        title: cleanText(item.title),
        description:
          description.length > 300
            ? `${description.slice(0, 300).trim()}…`
            : description,
        url: item.link,
        thumbnail: findImage(item),
        createdAt: toIsoDate(item.pubDate),
        source,
      };
    })
    .sort((a, b) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return bTime - aTime;
    });
}

async function fetchLatestNews() {
  for (const feed of feeds) {
    try {
      const url = new URL(RSS_API_URL);
      url.searchParams.set("rss_url", feed.url);
      url.searchParams.set("count", "30");

      const payload = await requestJson(url.toString());
      if (payload?.status !== "ok") continue;

      const stories = normalizeNews(payload, feed.source);
      if (stories.length) return stories;
    } catch {
      continue;
    }
  }

  return [];
}

export const cryptoNewsApi = createApi({
  reducerPath: "cryptoNewsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/" }),
  endpoints: (builder) => ({
    getCryptoNews: builder.query({
      queryFn: async () => {
        const stories = await fetchLatestNews();

        if (stories.length) {
          return { data: { stories } };
        }

        return {
          error: {
            status: "CUSTOM_ERROR",
            error: "News sources are unavailable.",
          },
        };
      },
    }),
  }),
});

export const { useGetCryptoNewsQuery } = cryptoNewsApi;
