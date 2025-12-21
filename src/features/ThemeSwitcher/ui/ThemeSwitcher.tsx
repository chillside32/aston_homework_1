import { useTheme } from "../../../shared/lib/theme/useTheme";
import styles from "./ThemeSwitcher.module.css";

export const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();
  const className = theme === "dark" ? styles.buttonDark : styles.button;

  return (
    <button className={className} onClick={toggleTheme}>
      {theme === "dark" ? "🌞" : "🌚"}
    </button>
  );
};
