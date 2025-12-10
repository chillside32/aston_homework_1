import React, { useState, useEffect, useMemo } from "react";
import { MainLayout } from "../shared/layouts/MainLayout";
import { LayoutHeader } from "../widgets/LayoutHeader/LayoutHeader";
import { LayoutFooter } from "../widgets/LayoutFooter/LayoutFooter";
import { PostList } from "../widgets/PostList/PostList";
import type { Post } from "../entities/post/model/types";
import { Modal } from "../shared/ui/Modal/Modal";
import { Button } from "../shared/ui/Button/Button";
import { withLoading } from "../shared/lib/hoc/withLoading";
import { PostLengthFilter } from "../features/PostLengthFilter/ui/PostLengthFilter";
import { filterByLength } from "../features/PostLengthFilter/lib/filterByLength";

// Mock data
const postsMock: Post[] = [
  { id: 1, title: "Первый пост", body: "Это тело первого поста" },
  { id: 2, title: "Второй пост", body: "Это тело второго поста" },
  { id: 3, title: "Третий пост", body: "Это тело третьего поста" },
];

const PostListWitchLoading = withLoading(PostList);

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [minTitleLength, setMinTitleLength] = useState(0);

  const filteredPosts = useMemo(
    () => filterByLength(postsMock, minTitleLength),
    [minTitleLength]
  );

  useEffect(() => {
    // имитация загрузки с сервера
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <MainLayout>
      <LayoutHeader onAboutClick={() => setIsModalOpen(true)} />
      <PostLengthFilter value={minTitleLength} onChange={setMinTitleLength} />

      <PostListWitchLoading posts={filteredPosts} isLoading={isLoading} />

      <LayoutFooter />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <Modal.Header>О проекте</Modal.Header>
        <Modal.Body>Этот блог создан в рамках домашнего задания.</Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setIsModalOpen(false)}>Закрыть</Button>
        </Modal.Footer>
      </Modal>
    </MainLayout>
  );
};

export default App;
