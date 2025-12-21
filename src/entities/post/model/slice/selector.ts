import type { RootState } from "../../../../app/providers/store/store";
import { postsAdapter } from "./postSlice";

export const postSelectors = postsAdapter.getSelectors<RootState>(
  (state) => state.posts
);
