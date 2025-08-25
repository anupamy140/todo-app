import { useTodoContext } from "../context/TodoContext";

export const useTodos = () => {
  const { todos, addTodo, toggleTodo, removeTodo } = useTodoContext();

  const activeTodos = todos.filter((t) => !t.completed);
  const completedTodos = todos.filter((t) => t.completed);

  return { todos, activeTodos, completedTodos, addTodo, toggleTodo, removeTodo };
};
