// API : _______________________ >
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const cryptoApiHeaders = {
  "x-rapidapi-key": "1ef2bf169emshcd0674c57699db0p17914fjsn12f5e59aa538",
  "x-rapidapi-host": "coinranking1.p.rapidapi.com",
};

// ✅ base URL
const baseUrl = "https://coinranking1.p.rapidapi.com";

// ✅ request helper
const createRequest = (url) => ({
  url,
  headers: cryptoApiHeaders,
});

// CREATING an Api :
export const cryptoApi = createApi({
  reducerPath: "cryptoApi",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getCryptos: builder.query({
      query: (count) => createRequest(`/coins?limit=${count}`),
    }),
    getCryptoDetails: builder.query({
      query: (coinId) => createRequest(`/coin/${coinId}`),
    }),
    // Line Chart ... End point ...
    getCryptoHistory: builder.query({
      query: ({ coinId, timePeriod }) =>
        createRequest(`/coin/${coinId}/history?timePeriod=${timePeriod}`),
    }),
  }),
});

export const {
  useGetCryptosQuery,
  useGetCryptoDetailsQuery,
  useGetCryptoHistoryQuery,
} = cryptoApi;
