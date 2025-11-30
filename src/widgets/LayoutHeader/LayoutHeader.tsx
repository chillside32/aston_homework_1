import React from "react";
import styles from "./LayoutHeader.module.css";

export const LayoutHeader: React.FC = () => {
  return (
    <header className={styles.header}>
      <h1>Мой блог</h1>
    </header>
  );
};
