import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import type { Post } from "../types";
import { postsApi } from "../../api/postApi";

export const postsAdapter = createEntityAdapter<Post>({});

const initialState = postsAdapter.getInitialState();

export const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addMatcher(
      postsApi.endpoints.getPosts.matchFulfilled,
      (state, { payload }) => {
        postsAdapter.setAll(state, payload);
      }
    );

    builder.addMatcher(
      postsApi.endpoints.getPostById.matchFulfilled,
      (state, { payload }) => {
        postsAdapter.upsertOne(state, payload);
      }
    );
  },
});

export const postReducer = postSlice.reducer;
