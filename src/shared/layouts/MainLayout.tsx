import React from "react";
import styles from "./MainLayout.module.css";
import { useTheme } from "../lib/theme/useTheme";

type MainLayoutProps = React.PropsWithChildren;

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { theme } = useTheme();
  return (
    <div
      className={`${styles.layout} ${
        theme === "dark" ? styles.dark : styles.light
      }`}
    >
      <div className={styles.content}>{children}</div>
    </div>
  );
};
