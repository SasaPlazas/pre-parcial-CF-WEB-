import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Character } from "../store/slices/characterSlice";

export const fetchRickandMortyAPI = createApi({
  reducerPath: "fetchRickandMortyAPI",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rickandmortyapi.com/api/character",
  }),
  endpoints: (builder) => ({
    getCharacters: builder.query<Character[], number | void>({
      query: () => "",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      transformResponse: (data: any, _meta, limit = 20) =>
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (data?.results ?? []).slice(0, limit).map(({ id, name, status, species, image }: any) => ({
          id,
          name,
          status,
          species,
          image,
        })),
    }),
  }),
});

export const { useGetCharactersQuery } = fetchRickandMortyAPI;
