import React from "react";
import TodoItem from "./TodoItem";
import type { Todo } from "../context/TodoContext";

const TodoList: React.FC<{ todos: Todo[] }> = ({ todos }) => {
  if (!todos.length)
    return (
      <p className="text-center text-gray-400 dark:text-gray-500 italic mt-6">
        🎉 Nothing here — you’re all caught up!
      </p>
    );

  return (
    <div>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
