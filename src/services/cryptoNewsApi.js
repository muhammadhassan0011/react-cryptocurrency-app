import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = "https://newsdata.io/api/1";
const API_KEY = "pub_10181117e5054cbaa06a1c666a117352";

export const cryptoNewsApi = createApi({
  reducerPath: "cryptoNewsApi",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getCryptosNews: builder.query({
      query: ({ newsCategory, count }) =>
        `/latest?apikey=${API_KEY}&q=${newsCategory}%20cryptocurrency&size=${count}`,
    }),
  }),
});

export const { useGetCryptosNewsQuery } = cryptoNewsApi;
