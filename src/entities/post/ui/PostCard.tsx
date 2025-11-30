import React from "react";
import type { Post } from "../model/types";
import styles from "./PostCard.module.css";

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <article className={styles.card}>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </article>
  );
};
