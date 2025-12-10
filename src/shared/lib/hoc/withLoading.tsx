import type { ComponentType, FC } from "react";
import styles from "./withLoading.module.css";
import { useTheme } from "../theme/useTheme";

export function withLoading<P extends object>(
  WrappedComponent: ComponentType<P>
) {
  type Props = P & { isLoading: boolean };

  const ComponentWithLoading: FC<Props> = ({ isLoading, ...rest }) => {
    const { theme } = useTheme();
    if (isLoading) {
      return (
        <div
          className={`${styles.loading} ${theme === "dark" ? styles.dark : ""}`}
        >
          <div className={styles.spinner} />
          <span className={styles.text}>Загрузка постов…</span>
        </div>
      );
    }

    return <WrappedComponent {...(rest as P)} />;
  };

  return ComponentWithLoading;
}
