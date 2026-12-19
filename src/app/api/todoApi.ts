import { createAsyncThunk} from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { CalendarTodo } from "../types/typesTodoApi";
import { api } from "./api";
import { appToast } from "../shared/ui/AppToast";

export const fetchTodosApi = createAsyncThunk(
  "allTodo/fethcAll",
  async (_, thunkAPI) => {
    try {
      const response = await api.get("/api/todo");
      return response.data;
    } catch (error) {
      const err = error as AxiosError;
      return thunkAPI.rejectWithValue(
        err.response?.data || "Something went wrong",
      );
    }
  },
);

export const addTodoApi = createAsyncThunk(
  "todoData/addTodo",
  async (
    newTodo: {
      title: string;
      description?: string;
      isImportant?: boolean;
      isCompletedTask?: boolean;
      start?: Date | string | null;
      end?: Date | string | null;
      eventId?: string | null;
    },
    thunkAPI,
  ) => {
    try {
      const payload = {
        ...newTodo,
      };

      const response = await api.post("/api/todo", payload);
      appToast.success("The task was created successefully");
      return response.data;
    } catch (error) {
      const err = error as AxiosError;
      return thunkAPI.rejectWithValue(
        err.response?.data || "Something went wrong",
      );
    }
  },
);

export const updateTodotApi = createAsyncThunk(
  "todoData/updateTodo",
  async (
    payload: { id: string; todoData: Partial<CalendarTodo> },
    thunkAPI,
  ) => {
    try {
      const response = await api.patch(
        `/api/todo/${payload.id}`,
        payload.todoData,
      );
      appToast.success("The task was update successefully");
      return response.data;
    } catch (error) {
      const err = error as AxiosError;
      return thunkAPI.rejectWithValue(
        err.response?.data || "Something went wrong",
      );
    }
  },
);

export const favoriteTodoApi = createAsyncThunk(
  "todoData/importantTodo",
  async (payload: { id: string; isImportant: boolean }, thunkAPI) => {
    try {
      const response = await api.patch(`/api/todo/${payload.id}`, {
        isImportant: payload.isImportant,
      });
      return response.data;
    } catch (error) {
      const err = error as AxiosError;
      return thunkAPI.rejectWithValue(
        err.response?.data || "Something went wrong",
      );
    }
  },
);

export const completedTodoApi = createAsyncThunk(
  "todoData/completedTodo",
  async (payload: { id: string; isCompletedTask: boolean }, thunkAPI) => {
    try {
      const response = await api.patch(`/api/todo/${payload.id}`, {
        isCompletedTask: payload.isCompletedTask,
      });
      appToast.success(
        'The task was successfully completed and moved to the "Completed" folder.',
      );

      return response.data;
    } catch (error) {
      const err = error as AxiosError;
      return thunkAPI.rejectWithValue(
        err.response?.data || "Something went wrong",
      );
    }
  },
);

export const deleteTodoApi = createAsyncThunk<
  { id: string; eventId: string | null },
  string
>("todoData/deleteTodo", async (id, thunkAPI) => {
  try {
    const response = await api.delete(`/api/todo/${id}`);

    appToast.delete("The task was deleted successfully");

    return {
      id: response.data.data._id,
      eventId: response.data.data.eventId ?? null,
    };
  } catch (error) {
    const err = error as AxiosError;

    return thunkAPI.rejectWithValue(
      err.response?.data || "Something went wrong",
    );
  }
});



export const deleteManyTodosApi = createAsyncThunk<string[], string[]>(
  "todoData/deleteManyTodos",
  async (ids, thunkAPI) => {
    try {
      const response = await api.delete("/api/todo", { data: { ids } });

      appToast.delete(`Deleted tasks: ${response.data.data.deletedCount}`);

      return response.data.data.deletedIds;
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;

      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Something went wrong",
      );
    }
  },
);