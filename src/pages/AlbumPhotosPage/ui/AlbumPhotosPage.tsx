import React from "react";
import { useParams } from "react-router-dom";

const AlbumPhotosPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div>
      <h1>Фотографии альбома №{id}</h1>
      <p>Здесь будут фото этого альбома</p>
    </div>
  );
};

export default AlbumPhotosPage;
