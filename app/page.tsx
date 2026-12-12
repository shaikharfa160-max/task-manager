"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import TaskForm from "@/components/TaskForm";
import TaskCard from "@/components/TaskCard";
import { Task, initialTasks, getPendingCount } from "@/data/tasks";

type FilterType = "All" | "Pending" | "Completed";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filter, setFilter] = useState<FilterType>("All");

  const addTask = (title: string, description: string): void => {
    const newTask: Task = {
      id: Date.now(),
      title,
      description,
      completed: false,
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  };

  const toggleTask = (id: number): void => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id: number): void => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Pending") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  const pendingCount = getPendingCount(tasks);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100 px-4 py-8 md:px-8">

        <div className="max-w-5xl mx-auto">

          <section className="relative overflow-hidden bg-blue-600 text-white p-7 md:p-10 rounded-2xl mb-8">
            <div className="absolute right-5 top-2 text-7xl opacity-20">
              ✓
            </div>

            <h1 className="text-3xl md:text-4xl font-bold">
              Manage Your Tasks
            </h1>

            <p className="mt-3 text-blue-100">
              Stay organized and complete your daily tasks.
            </p>

            <p className="mt-5 font-medium">
              {pendingCount} tasks remaining
            </p>
          </section>

          <TaskForm onAdd={addTask} />

          <section className="mt-8">

            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <h2 className="text-2xl font-bold text-gray-800">
                My Tasks
              </h2>

              <div className="flex gap-2">
                {(["All", "Pending", "Completed"] as FilterType[]).map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => setFilter(item)}
                      className={`px-3 py-2 rounded-lg text-sm transition ${
                        filter === item
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-600 hover:bg-blue-50"
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))}
            </div>

            {filteredTasks.length === 0 && (
              <div className="bg-white p-10 text-center rounded-xl">
                <p className="text-gray-500">
                  No tasks found.
                </p>
              </div>
            )}

          </section>

        </div>

      </main>

      <div className="fixed bottom-4 right-4 bg-slate-900 text-white text-xs px-4 py-2 rounded-full shadow-lg">
        Task Manager
      </div>
    </>
  );
}