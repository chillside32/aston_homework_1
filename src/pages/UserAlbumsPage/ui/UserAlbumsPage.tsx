import React from "react";
import { useParams } from "react-router-dom";
import { UserTabs } from "../../../widgets/UserTabs";

const UserAlbumsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div>
      <UserTabs />
      <h1>Альбомы Пользователя №{id}</h1>
      <p>Здесь будут альбомы пользователя</p>
    </div>
  );
};

export default UserAlbumsPage;
