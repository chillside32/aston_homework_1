import React from "react";
import type { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";
import { useTheme } from "../../lib/theme/useTheme";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: React.FC<ButtonProps> = ({ children, ...props }) => {
  const { theme } = useTheme();
  const className = theme === "dark" ? styles.buttonDark : styles.button;
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
};
