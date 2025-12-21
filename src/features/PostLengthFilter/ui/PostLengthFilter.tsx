import type { ChangeEventHandler } from "react";
import styles from "./PostLengthFilter.module.css";
import { useTheme } from "../../../shared/lib/theme/useTheme";

type PostLengthFilterProps = {
  value: number;
  onChange: (value: number) => void;
};

export const PostLengthFilter = ({
  value,
  onChange,
}: PostLengthFilterProps) => {
  const { theme } = useTheme();

  const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    const raw = event.target.value;

    if (raw === "") {
      onChange(0);
      return;
    }

    onChange(Number(raw));
  };

  return (
    <div
      className={`${styles.container} ${theme === "dark" ? styles.dark : ""}`}
    >
      <label className={styles.label}>
        Минимальная длина заголовка:
        <input
          className={styles.input}
          type="number"
          min={0}
          value={value === 0 ? "" : value}
          onChange={handleChange}
        />
      </label>
    </div>
  );
};
