import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { TodoProvider } from "./context/TodoContext";
import AllTodos from "./pages/AllTodos";
import ActiveTodos from "./pages/ActiveTodos";
import CompletedTodos from "./pages/CompletedTodos";

const App: React.FC = () => {
  return (
    <TodoProvider>
      <Router>
        <div className="min-h-screen w-full flex justify-center items-start bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500">
          <div className="w-full max-w-lg mt-12 p-6 bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700">
            <h1 className="text-3xl font-extrabold text-center mb-8 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              ✅ My Todo List
            </h1>

            <nav className="flex justify-center gap-6 mb-6">
              {[
                { path: "/todo-app", label: "All" },
                { path: "/active", label: "Active" },
                { path: "/completed", label: "Completed" },
              ].map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg text-sm font-medium transition ${
                      isActive
                        ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md"
                        : "text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <Routes>
              <Route path="/todo-app" element={<AllTodos />} />
              <Route path="/active" element={<ActiveTodos />} />
              <Route path="/completed" element={<CompletedTodos />} />
            </Routes>
          </div>
        </div>
      </Router>
    </TodoProvider>
  );
};

export default App;
