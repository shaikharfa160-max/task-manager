import type { Timestamp } from "firebase/firestore";

export type Task = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Timestamp | null;
};

export const appName: string = "Task Manager";

export const getPendingCount = (tasks: Task[]): number => {
  return tasks.filter((task) => !task.completed).length;
};
