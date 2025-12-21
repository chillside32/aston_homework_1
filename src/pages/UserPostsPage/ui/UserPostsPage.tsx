import React from "react";
import { useParams } from "react-router-dom";
import { UserTabs } from "../../../widgets/UserTabs";
import { useGetPostsQuery } from "../../../entities/post/api/postApi";

const UserPostsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const userId = Number(id);

  const { data, isLoading, error } = useGetPostsQuery({ userId });

  console.log("userId:", userId);
  console.log("data:", data);
  console.log("isLoading:", isLoading);
  console.log("error:", error);

  if (isLoading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка</div>;

  return (
    <div>
      <UserTabs />
      <h1>Посты Пользователя №{id}</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default UserPostsPage;
