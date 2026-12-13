"use client";

import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { signInAnonymously } from "firebase/auth";
import Navbar from "@/components/Navbar";
import TaskForm from "@/components/TaskForm";
import TaskCard from "@/components/TaskCard";
import { Task, getPendingCount } from "@/data/tasks";
import { getFirebaseServices } from "@/lib/firebase";

type FilterType = "All" | "Pending" | "Completed";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let unsubscribe = () => {};
    let cancelled = false;

    async function connectToFirestore() {
      try {
        const { auth, db } = getFirebaseServices();
        const { user } = await signInAnonymously(auth);
        if (cancelled) return;

        const tasksQuery = query(
          collection(db, "tasks"),
          where("ownerId", "==", user.uid),
        );
        unsubscribe = onSnapshot(
          tasksQuery,
          (snapshot) => {
            const loadedTasks = snapshot.docs.map((taskDoc) => ({
              id: taskDoc.id,
              ...(taskDoc.data() as Omit<Task, "id">),
            }));
            // Firestore may expose serverTimestamp() as null in the local
            // snapshot until the server acknowledges the write.
            loadedTasks.sort(
              (a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0),
            );
            setTasks(loadedTasks);
            setLoading(false);
            setError(null);
          },
          (loadError) => {
            console.error("Could not load tasks from Firestore:", loadError);
            setError("Tasks could not be loaded. Check your Firebase setup and Firestore rules.");
            setLoading(false);
          },
        );
      } catch (loadError) {
        console.error("Could not sign in anonymously:", loadError);
        setError("Could not connect to Firebase. Check your setup and enable Anonymous sign-in.");
        setLoading(false);
      }
    }

    void connectToFirestore();
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  const addTask = async (title: string, description: string): Promise<void> => {
    setError(null);
    try {
      const { auth, db } = getFirebaseServices();
      const user = auth.currentUser;
      if (!user) throw new Error("Firebase sign-in is not ready yet.");
      // Firestore updates the local snapshot immediately, but its promise can
      // stay pending until the server acknowledges the write. Let the form
      // clear as soon as the local write is queued, and report server errors
      // separately.
      void addDoc(collection(db, "tasks"), {
        title,
        description,
        completed: false,
        createdAt: serverTimestamp(),
        ownerId: user.uid,
      }).catch((writeError) => {
        console.error("Could not add task to Firestore:", writeError);
        setError("Task could not be saved. Check your internet connection and Firestore rules.");
      });
    } catch (writeError) {
      console.error("Could not add task to Firestore:", writeError);
      setError("Task could not be saved. Check your internet connection and Firestore rules.");
      throw writeError;
    }
  };

  const toggleTask = async (id: string): Promise<void> => {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;
    setError(null);
    try {
      const { db } = getFirebaseServices();
      await updateDoc(doc(db, "tasks", id), { completed: !task.completed });
    } catch (writeError) {
      console.error("Could not update task in Firestore:", writeError);
      setError("Task could not be updated. Check your internet connection and Firestore rules.");
    }
  };

  const deleteTask = async (id: string): Promise<void> => {
    setError(null);
    try {
      const { db } = getFirebaseServices();
      await deleteDoc(doc(db, "tasks", id));
    } catch (writeError) {
      console.error("Could not delete task from Firestore:", writeError);
      setError("Task could not be deleted. Check your internet connection and Firestore rules.");
    }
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

          {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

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
              {loading && <p className="text-gray-500">Loading tasks…</p>}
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
