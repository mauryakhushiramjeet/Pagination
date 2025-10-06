import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodoData, fetchTodoData } from "../fetures/todos/TodoSlice";

const TodoApp = () => {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchTodoData());
  }, []);
  const todo = useSelector((store) => store.userTodo);
  todo.TodoState || [].map((todo, index) => console.log(todo.title));
  console.log(todo);
  const handleAdd = () => {
    if (input.trim()) {
      dispatch(addTodoData(input));
      setInput("");
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center text-blue-600">
          📝 Todo App
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter a task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-grow px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600"
          >
            Add
          </button>
        </div>

        <ul className="space-y-2 h-36 overflow-y-scroll">
          {(todo.TodoState || []).slice().reverse().map((todo, index) => (
            <li
              key={index}
              className="bg-gray-100 px-4 py-2 rounded-xl shadow-sm text-gray-800"
            >
              {}✅ {todo.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoApp;
