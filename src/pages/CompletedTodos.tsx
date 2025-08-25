import React from "react";
import { useTodos } from "../hooks/useTodos";
import TodoList from "../components/TodoList";

const CompletedTodos: React.FC = () => {
  const { completedTodos } = useTodos();
  return <TodoList todos={completedTodos} />;
};

export default CompletedTodos;
