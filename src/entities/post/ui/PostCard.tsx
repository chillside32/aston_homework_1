import React from "react";
import type { Post } from "../model/types";
import styles from "./PostCard.module.css";
import { useTheme } from "../../../shared/lib/theme/useTheme";
import { CommentList } from "../../../widgets/CommentList/ui/CommentList";

interface Comment {
  id: number;
  text: string;
}

interface PostCardProps {
  post: Post;
  comments: Comment[];
  onPostClick: (id: number) => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  comments,
  onPostClick,
}) => {
  const { theme } = useTheme();

  const cardClass = theme === "dark" ? styles.cardDark : styles.card;

  const titleClass = theme === "dark" ? styles.titleDark : styles.title;

  const bodyClass = theme === "dark" ? styles.bodyDark : styles.body;
  return (
    <article className={cardClass}>
      <h3 className={titleClass} onClick={() => onPostClick(post.id)}>
        {post.title}
      </h3>
      <p className={bodyClass}>{post.body}</p>
      <CommentList comments={comments} />
    </article>
  );
};
