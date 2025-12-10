import React from "react";
import { useParams } from "react-router-dom";
import { UserTabs } from "../../../widgets/UserTabs";

const UserTodosPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div>
      <UserTabs />
      <h1>Задачи пользователя №{id}</h1>
      <p>Здесь будут задачи пользователя</p>
    </div>
  );
};

export default UserTodosPage;
