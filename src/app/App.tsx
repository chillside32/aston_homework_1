import React, { useState } from "react";
import { MainLayout } from "../shared/layouts/MainLayout";
import { LayoutHeader } from "../widgets/LayoutHeader/LayoutHeader";
import { LayoutFooter } from "../widgets/LayoutFooter/LayoutFooter";
import { PostList } from "../widgets/PostList/PostList";
import type { Post } from "../entities/post/model/types";
import { Modal } from "../shared/ui/Modal/Modal";

// Mock data
const postsMock: Post[] = [
  { id: 1, title: "Первый пост", body: "Это тело первого поста" },
  { id: 2, title: "Второй пост", body: "Это тело второго поста" },
  { id: 3, title: "Третий пост", body: "Это тело третьего поста" },
];

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <MainLayout>
      <LayoutHeader onAboutClick={() => setIsModalOpen(true)} />

      <PostList posts={postsMock} />

      <LayoutFooter />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>О проекте</h2>
        <p>Этот блог создан в рамках домашнего задания.</p>
      </Modal>
    </MainLayout>
  );
};

export default App;
