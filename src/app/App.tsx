import React from "react";
import { MainLayout } from "../shared/layouts/MainLayout";
import { LayoutHeader } from "../widgets/LayoutHeader/LayoutHeader";
import { LayoutFooter } from "../widgets/LayoutFooter/LayoutFooter";
import { PostList } from "../widgets/PostList/PostList";
import type { Post } from "../entities/post/model/types";

const postsMock: Post[] = [
  { id: 1, title: "Первый пост", body: "Это тело первого поста" },
  { id: 2, title: "Второй пост", body: "Это тело второго поста" },
  { id: 3, title: "Третий пост", body: "Это тело третьего поста" },
];

const App: React.FC = () => {
  return (
    <MainLayout>
      <LayoutHeader />

      <PostList posts={postsMock} />

      <LayoutFooter />
    </MainLayout>
  );
};

export default App;
