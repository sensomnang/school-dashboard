"use client";

import { useState } from "react";

type Todo = {
  id: number;
  title: string;
  date: string;
  done: boolean;
};

const initialTodos: Todo[] = [
  { id: 1, title: "Review Teacher Attendance Records", date: "March 11, 2035", done: true },
  { id: 2, title: "Prepare Science Fair Guidelines", date: "March 13, 2035", done: false },
  { id: 3, title: "Update Library Book Inventory", date: "March 14, 2035", done: false },
];

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [newTitle, setNewTitle] = useState("");

  function addTodo() {
    const title = newTitle.trim();
    if (!title) return;

    const todo: Todo = {
      id: Date.now(),
      title,
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
      done: false,
    };

    setTodos([...todos, todo]);
    setNewTitle("");
  }

  function toggleTodo(id: number) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h2 className="chart-title">To Do List</h2>
      </div>

      <ul className="todo-list">
        {todos.map((t) => (
          <li className="todo-item" key={t.id}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleTodo(t.id)}
            />
            <div className="todo-text">
              <p className={`todo-title ${t.done ? "done" : ""}`}>{t.title}</p>
              <span className="todo-date">
                <i className="bi bi-calendar3 me-1"></i>
                {t.date}
              </span>
            </div>
            <button
              className="todo-delete"
              onClick={() => deleteTodo(t.id)}
              aria-label="Delete"
            >
              <i className="bi bi-trash"></i>
            </button>
          </li>
        ))}
      </ul>

      <div className="todo-form">
        <input
          type="text"
          placeholder="Add new task..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />
        <button onClick={addTodo}>Add</button>
      </div>
    </div>
  );
}