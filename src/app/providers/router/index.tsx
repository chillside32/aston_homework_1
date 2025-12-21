import type { FC } from "react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import App from "../../App";
import { PostsPage } from "../../../pages/PostPage";
import { PostDetailsPage } from "../../../pages/PostDetailsPage";
import { UserAlbumsPage } from "../../../pages/UserAlbumsPage";
import { AlbumPhotosPage } from "../../../pages/AlbumPhotosPage";
import { UserTodosPage } from "../../../pages/UserTodosPage";
import { UserPostsPage } from "../../../pages/UserPostsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to="/posts" replace />,
      },
      {
        path: "posts",
        element: <PostsPage />,
      },
      {
        path: "posts/:id",
        element: <PostDetailsPage />,
      },
      {
        path: "users/:id/albums",
        element: <UserAlbumsPage />,
      },
      {
        path: "albums/:id/photos",
        element: <AlbumPhotosPage />,
      },
      {
        path: "users/:id/todos",
        element: <UserTodosPage />,
      },
      {
        path: "users/:id/posts",
        element: <UserPostsPage />,
      },
    ],
  },
]);

export const AppRouter: FC = () => {
  return <RouterProvider router={router} />;
};
