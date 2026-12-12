export type Task = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

export const appName: string = "Task Manager";

export const initialTasks: Task[] = [
  {
    id: 1,
    title: "Learn Next.js",
    description: "Study components, routing and layouts.",
    completed: false,
  },
  {
    id: 2,
    title: "Practice Tailwind CSS",
    description: "Practise Flexbox, spacing and styling.",
    completed: true,
  },
  {
    id: 3,
    title: "Learn TypeScript",
    description: "Understand types, arrays and objects.",
    completed: false,
  },
];

// Normal function
export function getTaskById(id: number): Task | undefined {
  return initialTasks.find((task) => task.id === id);
}

// Arrow function
export const getPendingCount = (tasks: Task[]): number => {
  return tasks.filter((task) => !task.completed).length;
};