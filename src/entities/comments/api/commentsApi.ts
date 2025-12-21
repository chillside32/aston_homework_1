import { baseApi } from "../../../shared/api/baseApi";

export type Comment = {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
};

export const commentsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCommentsByPostId: build.query<Comment[], number>({
      query: (postId) => `/comments?postId=${postId}`,
      providesTags: (result, _err, postId) =>
        result
          ? [
              ...result.map((c) => ({ type: "Comments" as const, id: c.id })),
              { type: "Comments" as const, id: `POST_${postId}` },
            ]
          : [{ type: "Comments" as const, id: `POST_${postId}` }],
    }),
  }),
});

export const { useGetCommentsByPostIdQuery } = commentsApi;
