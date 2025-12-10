import React, { useMemo, useCallback } from "react";
import type { Post } from "../../entities/post/model/types";
import { PostCard } from "../../entities/post/ui/PostCard";
import styles from "./PostList.module.css";

interface PostListProps {
  posts: Post[];
}

const commentsMock = [
  { id: 1, text: "Первый комментарий." },
  { id: 2, text: "Второй комментарий." },
  { id: 3, text: "Третий комментарий." },
];

export const PostList: React.FC<PostListProps> = ({ posts }) => {
  const handlePostClick = useCallback((postId: number) => {
    console.log("Клик по посту", postId);
  }, []);
  const postItems = useMemo(
    () =>
      posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          comments={commentsMock}
          onPostClick={handlePostClick}
        />
      )),
    [posts, handlePostClick]
  );
  return <section className={styles.list}>{postItems}</section>;
};
