import React, { useState } from "react";
import { useTodos } from "../hooks/useTodos";

const TodoForm: React.FC = () => {
  const [text, setText] = useState("");
  const { addTodo } = useTodos();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        className="flex-1 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-400 dark:focus:ring-purple-500 outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="✍️ Add a new task..."
      />
      <button
        className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-5 py-2 rounded-lg shadow-md hover:opacity-90 transition"
      >
        Add
      </button>
    </form>
  );
};

export default TodoForm;
