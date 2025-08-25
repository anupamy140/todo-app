import React from "react";
import type { Todo } from "../context/TodoContext";
import { useTodos } from "../hooks/useTodos";
import { motion } from "framer-motion";

const TodoItem: React.FC<{ todo: Todo }> = ({ todo }) => {
  const { toggleTodo, removeTodo } = useTodos();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 50 }}
      className="flex justify-between items-center p-4 rounded-xl shadow-md mb-3 
                 bg-white/80 dark:bg-gray-700/70 border border-gray-200 dark:border-gray-600 
                 hover:shadow-lg transition"
    >
      <span
        onClick={() => toggleTodo(todo.id)}
        className={`cursor-pointer flex-1 select-none text-base ${
          todo.completed
            ? "line-through text-gray-400 dark:text-gray-500"
            : "text-gray-800 dark:text-gray-200"
        }`}
      >
        {todo.text}
      </span>
      <button
        onClick={() => removeTodo(todo.id)}
        className="text-red-500 hover:text-red-600 dark:hover:text-red-400 font-bold text-lg ml-3 transition"
      >
        ✕
      </button>
    </motion.div>
  );
};

export default TodoItem;
