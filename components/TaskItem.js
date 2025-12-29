"use client";
import { useState } from "react";

export default function TaskItem({ task, tasks, setTasks }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.text);

  const saveTask = () => {
    const updatedTasks = tasks.map(t =>
      t.id === task.id ? { ...t, text } : t
    );
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setTasks(updatedTasks);
    setIsEditing(false);
  };

  const deleteTask = () => {
    const updatedTasks = tasks.filter(t => t.id !== task.id);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setTasks(updatedTasks);
  };

  return (
    <li>
      {isEditing ? (
        <input value={text} onChange={(e) => setText(e.target.value)} />
      ) : (
        <span>{task.text}</span>
      )}

      <div className="actions">
        {isEditing ? (
          <button onClick={saveTask}>💾</button>
        ) : (
          <button onClick={() => setIsEditing(true)}>✏️</button>
        )}
        <button onClick={deleteTask}>🗑️</button>
      </div>
    </li>
  );
}
