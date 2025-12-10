import React from "react";
import { useParams } from "react-router-dom";
import { UserTabs } from "../../../widgets/UserTabs";

const UserPostsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div>
      <UserTabs />
      <h1>Посты Пользователя №{id}</h1>
      <p>Здесь будут посты этого пользователя</p>
    </div>
  );
};

export default UserPostsPage;
