import { baseApi } from "../../../shared/api/baseApi";

export type Album = {
  userId: number;
  id: number;
  title: string;
};

export type Photo = {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
};

export const albumsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAlbumsByUserId: build.query<Album[], number>({
      query: (userId) => `/albums?userId=${userId}`,
      providesTags: (result, _err, userId) =>
        result
          ? [
              ...result.map((a) => ({ type: "Albums" as const, id: a.id })),
              { type: "Albums" as const, id: `USER_${userId}` },
            ]
          : [{ type: "Albums" as const, id: `USER_${userId}` }],
    }),

    getPhotosByAlbumId: build.query<Photo[], number>({
      query: (albumId) => `/photos?albumId=${albumId}`,
      providesTags: (result, _err, albumId) =>
        result
          ? [
              ...result.map((p) => ({ type: "Photos" as const, id: p.id })),
              { type: "Photos" as const, id: `ALBUM_${albumId}` },
            ]
          : [{ type: "Photos" as const, id: `ALBUM_${albumId}` }],
    }),
  }),
});

export const { useGetAlbumsByUserIdQuery, useGetPhotosByAlbumIdQuery } =
  albumsApi;
