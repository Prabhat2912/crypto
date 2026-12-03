import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const coinGeckoApi = createApi({
  reducerPath: "coinGeckoApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.coingecko.com/api/v3" }),
  endpoints: (builder) => ({
    getExchanges: builder.query({
      query: (perPage = 20) => `/exchanges?per_page=${perPage}&page=1`,
    }),
  }),
});

export const { useGetExchangesQuery } = coinGeckoApi;
