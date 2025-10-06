import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./Slice/FetchTodoSlice";
import todoReduxThunkReducer from "./fetures/todos/TodoSlice";
const store = configureStore({
  reducer: {
    todo: todoReducer,
    userTodo: todoReduxThunkReducer,
  },
});
export default store;
