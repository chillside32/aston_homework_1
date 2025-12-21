import { baseApi } from "../../../shared/api/baseApi";

export type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export const todosApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTodosByUserId: build.query<Todo[], number>({
      query: (userId) => `/todos?userId=${userId}`,
      providesTags: (result, _err, userId) =>
        result
          ? [
              ...result.map((t) => ({ type: "Todos" as const, id: t.id })),
              { type: "Todos" as const, id: `USER_${userId}` },
            ]
          : [{ type: "Todos" as const, id: `USER_${userId}` }],
    }),
  }),
});

export const { useGetTodosByUserIdQuery } = todosApi;
