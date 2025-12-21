import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import type { User } from "../types";
import { usersApi } from "../../api/userApi";

export const usersAdapter = createEntityAdapter<User>();

const initialState = usersAdapter.getInitialState();

export const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addMatcher(
      usersApi.endpoints.getUsers.matchFulfilled,
      (state, { payload }) => {
        usersAdapter.setAll(state, payload);
      }
    );

    builder.addMatcher(
      usersApi.endpoints.getUserById.matchFulfilled,
      (state, { payload }) => {
        usersAdapter.upsertOne(state, payload);
      }
    );
  },
});

export const userReducer = userSlice.reducer;
