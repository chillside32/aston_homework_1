import React, { useState, useMemo } from "react";
import { PostList } from "../../../widgets/PostList/PostList";
import { withLoading } from "../../../shared/lib/hoc/withLoading";
import { PostLengthFilter } from "../../../features/PostLengthFilter/ui/PostLengthFilter";
import { filterByLength } from "../../../features/PostLengthFilter/lib/filterByLength";
import { usePosts } from "../../../features/PostList/model/hooks/usePosts";

const PostListWitchLoading = withLoading(PostList);

export const PostsPage: React.FC = () => {
  const [minTitleLength, setMinTitleLength] = useState(0);
  const { posts, isLoading } = usePosts();

  const filteredPosts = useMemo(
    () => filterByLength(posts, minTitleLength),
    [posts, minTitleLength]
  );

  return (
    <>
      <PostLengthFilter value={minTitleLength} onChange={setMinTitleLength} />
      <PostListWitchLoading posts={filteredPosts} isLoading={isLoading} />
    </>
  );
};
