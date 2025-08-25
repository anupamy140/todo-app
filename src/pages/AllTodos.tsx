import React from "react";
import { useTodos } from "../hooks/useTodos";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

const AllTodos: React.FC = () => {
  const { todos } = useTodos();
  return (
    <div>
      <TodoForm />
      <TodoList todos={todos} />
    </div>
  );
};

export default AllTodos;
