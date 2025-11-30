import React from "react";
import type { Post } from "../model/types";
import styles from "./PostCard.module.css";
import { useTheme } from "../../../shared/lib/theme/useTheme";

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const { theme } = useTheme();

  const cardClass = theme === "dark" ? styles.cardDark : styles.card;

  const titleClass = theme === "dark" ? styles.titleDark : styles.title;

  const bodyClass = theme === "dark" ? styles.bodyDark : styles.body;
  return (
    <article className={cardClass}>
      <h3 className={titleClass}>{post.title}</h3>
      <p className={bodyClass}>{post.body}</p>
    </article>
  );
};
