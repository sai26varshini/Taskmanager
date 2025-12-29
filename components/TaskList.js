"use client";
import { useEffect, useState } from "react";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks") || "[]");
    setTasks(stored);
  }, []);

  return (
    <>
      <TaskForm tasks={tasks} setTasks={setTasks} />

      <ul>
        {tasks.length === 0 && (
          <p className="empty">No tasks yet ✨</p>
        )}

        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            tasks={tasks}
            setTasks={setTasks}
          />
        ))}
      </ul>
    </>
  );
}
