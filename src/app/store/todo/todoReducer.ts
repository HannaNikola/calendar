import { fetchDeletedUser, fetchLogoutUser } from "@/app/api/authApi";
import {
  addTodoApi,
  fetchTodosApi,
  updateTodotApi,
  deleteTodoApi,
  favoriteTodoApi,
  completedTodoApi,
  deleteManyTodosApi,
} from "@/app/api/todoApi";
import { TodoStateProps } from "@/app/types/typesTodoApi";
import { createSlice } from "@reduxjs/toolkit";

const initialState: TodoStateProps = {
  todos: [],
  status: "idle",
  error: null,
};

const todolSlice = createSlice({
  name: "todos",

  initialState,

  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodosApi.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTodosApi.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.todos = action.payload;
      })
      .addCase(fetchTodosApi.rejected, (state, action) => {
        state.status = "failed";
        state.error = (action.payload as string) || "Unknown error";
      })
      .addCase(addTodoApi.pending, (state) => {
        state.status = "loading";
      })
      .addCase(addTodoApi.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.todos = [...state.todos, action.payload];
      })
      .addCase(addTodoApi.rejected, (state, action) => {
        state.status = "failed";
        state.error = (action.payload as string) || "Unknown error";
      })
      .addCase(updateTodotApi.pending, (state) => {
        state.status = "loading";
      })
      .addCase(updateTodotApi.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.todos = state.todos.map((item) =>
          item._id === action.payload._id ? action.payload : item,
        );
      })
      .addCase(updateTodotApi.rejected, (state, action) => {
        state.status = "failed";
        state.error = (action.payload as string) || "Unknown error";
      })
      .addCase(deleteTodoApi.pending, (state) => {
        state.status = "loading";
      })
      .addCase(deleteTodoApi.fulfilled, (state, action) => {
        state.status = "succeeded";

        state.todos = state.todos.filter(
          (item) => item._id !== action.payload.id,
        );
      })
      .addCase(deleteTodoApi.rejected, (state, action) => {
        state.status = "failed";
        state.error = (action.payload as string) || "Unknown error";
      })
      .addCase(deleteManyTodosApi.pending, (state) => {
        state.status = "loading";
      })
      .addCase(deleteManyTodosApi.fulfilled, (state, action) => {
        state.status = "succeeded";
        const removed = new Set(action.payload);
        state.todos = state.todos.filter((item) => !removed.has(item._id));
      })
      .addCase(deleteManyTodosApi.rejected, (state, action) => {
        state.status = "failed";
        state.error = (action.payload as string) || "Unknown error";
      })
      .addCase(favoriteTodoApi.pending, (state) => {
        state.status = "loading";
      })
      .addCase(favoriteTodoApi.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.todos = state.todos.map((item) =>
          item._id === action.payload._id ? action.payload : item,
        );
      })
      .addCase(favoriteTodoApi.rejected, (state, action) => {
        state.status = "failed";
        state.error = (action.payload as string) || "Unknown error";
      })
      .addCase(completedTodoApi.pending, (state) => {
        state.status = "loading";
      })
      .addCase(completedTodoApi.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.todos = state.todos.map((item) =>
          item._id === action.payload._id ? action.payload : item,
        );
      })
      .addCase(completedTodoApi.rejected, (state, action) => {
        state.status = "failed";
        state.error = (action.payload as string) || "Unknown error";
      })
      .addCase(fetchLogoutUser.fulfilled, () => initialState)
      .addCase(fetchDeletedUser.fulfilled, () => initialState);
  },
});

export const todoReducer = todolSlice.reducer;
