import { baseApi } from "../../../shared/api/baseApi";
import type { Post } from "../model/types";

export const postsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPosts: build.query<Post[], { userId?: number } | void>({
      query: (arg) => {
        const userId = arg && "userId" in arg ? arg.userId : undefined;
        return userId ? `/posts?userId=${userId}` : "/posts";
      },
      providesTags: (result) =>
        result
          ? [
              { type: "Posts", id: "LIST" },
              ...result.map((p) => ({ type: "Posts" as const, id: p.id })),
            ]
          : [{ type: "Posts", id: "LIST" }],
    }),

    getPostById: build.query<Post, number>({
      query: (postId) => `/posts/${postId}`,
      providesTags: (_res, _err, postId) => [{ type: "Posts", id: postId }],
    }),

    addPost: build.mutation<Post, Pick<Post, "userId" | "title" | "body">>({
      query: (newPost) => ({
        url: "/posts",
        method: "POST",
        body: newPost,
      }),
      invalidatesTags: [{ type: "Posts", id: "LIST" }],
    }),

    updatePost: build.mutation<
      Post,
      Pick<Post, "id"> & Partial<Pick<Post, "title" | "body">>
    >({
      query: ({ id, ...patch }) => ({
        url: `/posts/${id}`,
        method: "PUT",
        body: patch,
      }),
      invalidatesTags: (_res, _err, arg) => [{ type: "Posts", id: arg.id }],
    }),

    deletePost: build.mutation<{ success: boolean }, number>({
      query: (id) => ({
        url: `/posts/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_res, _err, id) => [
        { type: "Posts", id },
        { type: "Posts", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetPostsQuery,
  useGetPostByIdQuery,
  useAddPostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} = postsApi;
