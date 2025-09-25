import { useState, useEffect } from "react";
import TodoList from "./TodoList/TodoList";
import TodoForm from "./TodoForm/TodoForm";
import type { Todo } from "./Todo";

const STORAGE_KEY = "todos.v1";



export default function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "") || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos((t) => [newTodo, ...t]);
  };

  const toggleTodo = (id: number) =>
    setTodos((t) => t.map(x => x.id === id ? { ...x, completed: !x.completed } : x));

  const editTodo = (id: number, text: string) =>
    setTodos((t) => t.map(x => x.id === id ? { ...x, text } : x));

  const deleteTodo = (id: number) => setTodos((t) => t.filter(x => x.id !== id));

  return (
    <main style={{
      width: "100vw",
      margin: "2rem auto",
      padding: "0 1rem",
      display: "flex",
      alignItems: "center",
      flexDirection: "column"
    }}>
      <h1>To‑Do</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onEdit={editTodo}
        onDelete={deleteTodo}
      />
    </main>
  );
}
