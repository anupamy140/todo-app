import React from "react";
import { useTodos } from "../hooks/useTodos";
import TodoList from "../components/TodoList";

const ActiveTodos: React.FC = () => {
  const { activeTodos } = useTodos();
  return <TodoList todos={activeTodos} />;
};

export default ActiveTodos;
