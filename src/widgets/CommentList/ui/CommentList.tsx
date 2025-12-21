import React, { useState, useCallback } from "react";
import { Button } from "../../../shared/ui/Button/Button";
import styles from "./CommentList.module.css";
import { useTheme } from "../../../shared/lib/theme/useTheme";

type Comment = {
  id: number;
  text: string;
};

interface CommentListProps {
  comments: Comment[];
}

export const CommentList: React.FC<CommentListProps> = ({ comments }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme } = useTheme();

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  if (comments.length === 0) {
    return null;
  }

  return (
    <div
      className={`${styles.container} ${theme === "dark" ? styles.dark : ""}`}
    >
      <Button onClick={toggle}>
        {isOpen
          ? "Скрыть комментарии"
          : `Показать комментарии (${comments.length})`}
      </Button>

      {isOpen && (
        <ul className={styles.list}>
          {comments.map((comment) => (
            <li key={comment.id} className={styles.item}>
              {comment.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
