"use client";

import { useEffect, useState } from "react";

interface Task {
  id: number;
  title: string;
  status: string;
  due_date?: string;
  priority: string;
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const fetchTasks = async () => {
    const res = await fetch("http://localhost:8000/tasks");
    const data = await res.json();
    setTasks(data);
  };

  const toggleStatus = async (task: Task) => {
    const newStatus = task.status === "done" ? "todo" : "done";
    await fetch(`http://localhost:8000/tasks/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    fetchTasks(); // refresh after update
  };

  useEffect(() => {
    fetchTasks();

    // Listen for manual refresh trigger (from Chat.tsx)
    const refreshHandler = () => fetchTasks();
    window.addEventListener("refreshTasks", refreshHandler);

    return () => {
      window.removeEventListener("refreshTasks", refreshHandler);
    };
  }, []);

  return (
    <div className="h-full p-4 overflow-y-auto">
      <h2 className="text-lg font-bold mb-2">Tasks</h2>
      {tasks.map((task) => (
        <div
          key={task.id}
          className="p-3 mb-2 border rounded shadow-sm bg-white dark:bg-gray-800 dark:text-white flex justify-between items-center"
        >
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={task.status === "done"}
              onChange={() => toggleStatus(task)}
              className="w-4 h-4"
            />
            <span className={task.status === "done" ? "line-through text-gray-500" : ""}>
                #{task.id} - {task.title}
            </span>
          </label>
          <div className="text-right text-sm text-gray-600 dark:text-gray-300">
            <div>Priority: {task.priority}</div>
            {task.due_date && <div>Due: {new Date(task.due_date).toLocaleString()}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
