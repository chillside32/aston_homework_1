import React from "react";
import styles from "./MainLayout.module.css";

type MainLayoutProps = React.PropsWithChildren;

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className={styles.layout}>
      <div className={styles.content}>{children}</div>
    </div>
  );
};
