import type { ButtonHTMLAttributes, PropsWithChildren } from "react";
import styles from "./Button.module.css";
import { useTheme } from "../../lib/theme/useTheme";

type ButtonProps = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>;

export const Button = ({
  children,
  type = "button",
  ...props
}: ButtonProps) => {
  const { theme } = useTheme();
  const className = theme === "dark" ? styles.buttonDark : styles.button;

  return (
    <button type={type} className={className} {...props}>
      {children}
    </button>
  );
};
