import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetchTodoData = createAsyncThunk("/todo/fetchTodos", async () => {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=5"
  );
  return await response.json();
});
export const addTodoData = createAsyncThunk("/todos/addTodo", async (title) => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    body: JSON.stringify({
      title,
      error: null,
      isLoading: false,
    }),
    headers: {
      "Content-type": "application/json",
    },
  });
  return await response.json();
});
const TodoSlice = createSlice({
  name: "userTodo",
  initialState: {
    TodoState: [],
    error: null,
    isLoading: false,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTodoData.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchTodoData.fulfilled, (state, action) => {
      state.TodoState = action.payload;
      state.isLoading = false;
    });
    builder.addCase(fetchTodoData.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message;
    });
    builder.addCase(addTodoData.fulfilled, (state, action) => {
      state.TodoState.push(action.payload);
    });
  },
});
export default TodoSlice.reducer;
