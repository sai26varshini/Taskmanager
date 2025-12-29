"use client";
import { useState } from "react";

export default function TaskForm({ tasks, setTasks }) {
  const [task, setTask] = useState("");

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = { id: Date.now(), text: task };
    const updatedTasks = [...tasks, newTask];

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setTasks(updatedTasks);
    setTask("");
  };

  return (
    <div className="task-form">
      <input
        placeholder="What do you want to do?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>
    </div>
  );
}
