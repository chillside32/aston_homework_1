import React from "react";
import styles from "./LayoutHeader.module.css";
import { ThemeSwitcher } from "../../features/ThemeSwitcher/ui/ThemeSwitcher";
import { useTheme } from "../../shared/lib/theme/useTheme";
import { Button } from "../../shared/ui/Button/Button";
// import { Modal } from "../../shared/ui/Modal/Modal";
// import { useState } from "react";

interface LayoutHeaderProps {
  onAboutClick: () => void;
}

export const LayoutHeader: React.FC<LayoutHeaderProps> = ({ onAboutClick }) => {
  const { theme } = useTheme();

  return (
    <header className={styles.header}>
      <h1 className={theme === "dark" ? styles.titleDark : styles.title}>
        Мой блог
      </h1>

      <div className={styles.actions}>
        <Button onClick={onAboutClick}>О проекте</Button>
        <ThemeSwitcher />
      </div>
    </header>
  );
};
