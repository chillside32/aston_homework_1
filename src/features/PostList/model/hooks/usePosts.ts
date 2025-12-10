import { useEffect, useState } from "react";
import type { Post } from "../../../../entities/post/model/types";

// временные мок-данные,
const postsMock: Post[] = [
  { id: 1, title: "Первый пост", body: "Это тело первого поста" },
  { id: 2, title: "Второй пост", body: "Это тело второго поста" },
  { id: 3, title: "Третий пост", body: "Это тело третьего поста" },
];

interface UsePostsResult {
  posts: Post[];
  isLoading: boolean;
}

export const usePosts = (): UsePostsResult => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // имитация запроса к серверу
    const timer = setTimeout(() => {
      setPosts(postsMock);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return { posts, isLoading };
};
