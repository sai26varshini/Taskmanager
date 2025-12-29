"use client";
import TaskList from "../components/TaskList";

export default function Home() {
  return (
    <div className="container">
      <h2>Task Manager</h2>
      <TaskList />
    </div>
  );
}
