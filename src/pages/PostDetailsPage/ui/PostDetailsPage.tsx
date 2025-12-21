import React from "react";
import { useParams } from "react-router-dom";

const PostDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div>
      <h1>Страница поста №{id}</h1>
      <p>Здесь будет подробная инфорация о посте</p>
    </div>
  );
};

export default PostDetailsPage;
