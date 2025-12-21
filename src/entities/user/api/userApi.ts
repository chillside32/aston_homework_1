import { baseApi } from "../../../shared/api/baseApi";
import type { User } from "../model/types";

export const usersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUsers: build.query<User[], void>({
      query: () => ({
        url: "/users",
        method: "GET",
      }),
      providesTags: (result) =>
        result
          ? [
              { type: "Users", id: "LIST" },
              ...result.map((user) => ({
                type: "Users" as const,
                id: user.id,
              })),
            ]
          : [{ type: "Users", id: "LIST" }],
    }),

    getUserById: build.query<User, number>({
      query: (userId) => ({
        url: `/users/${userId}`,
        method: "GET",
      }),
      providesTags: (_result, _error, userId) => [
        { type: "Users", id: userId },
      ],
    }),
  }),
  overrideExisting: false,
});

export const { useGetUsersQuery, useGetUserByIdQuery } = usersApi;
