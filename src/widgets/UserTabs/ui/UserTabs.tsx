import React from "react";
import { NavLink, useParams } from "react-router-dom";

import styles from "./UserTabs.module.css";
import { useTheme } from "../../../shared/lib/theme/useTheme";

const UserTabs: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { theme } = useTheme();

  if (!id) {
    return null;
  }

  return (
    <nav className={`${styles.tabs} ${theme === "dark" ? styles.dark : ""}`}>
      <NavLink
        to={`/users/${id}/posts`}
        className={({ isActive }) =>
          `${styles.tab} ${isActive ? styles.active : ""}`
        }
      >
        Посты
      </NavLink>

      <NavLink
        to={`/users/${id}/albums`}
        className={({ isActive }) =>
          `${styles.tab} ${isActive ? styles.active : ""}`
        }
      >
        Альбомы
      </NavLink>

      <NavLink
        to={`/users/${id}/todos`}
        className={({ isActive }) =>
          `${styles.tab} ${isActive ? styles.active : ""}`
        }
      >
        Задачи
      </NavLink>
    </nav>
  );
};

export default UserTabs;
