import Link from "next/link";
import { Task } from "@/data/tasks";

type TaskCardProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskCard({
  task,
  onToggle,
  onDelete,
}: TaskCardProps) {
  const slug = task.title.toLowerCase().replace(/\s+/g, "-");

  return (
    <div
      className={`relative bg-white p-5 rounded-xl border shadow-sm
      hover:shadow-lg transition duration-300
      ${task.completed ? "opacity-60" : "opacity-100"}`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="mt-1 w-5 h-5 accent-blue-600"
        />

        <div className="flex-1 min-w-0">
          <h3
            className={`font-semibold text-lg break-words ${
              task.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {task.title}
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            {task.description}
          </p>

          <span className="text-xs text-blue-600 block mt-3">
            {task.completed ? "Completed" : "Pending"}
          </span>
        </div>
      </div>

      <div className="flex justify-between items-center mt-5">
        <Link
          href={`/tasks/${task.id}/${slug}`}
          className="text-blue-600 text-sm hover:underline"
        >
          View Details
        </Link>

        <button
          onClick={() => onDelete(task.id)}
          className="text-red-500 text-sm hover:text-red-700 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
