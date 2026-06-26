import type { TodoTask } from "@/src/types";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { CalendarDays, Check, Pencil, Trash2 } from "lucide-react";

const priorityStyles = {
  low: "bg-emerald-100 text-emerald-700",
  medium: "bg-[#CFE8FF] text-[#2D7EC2]",
  high: "bg-[#F8C8DC] text-rose-700",
};

export function TaskCard({
  task,
  onToggle,
  onEdit,
  onDelete,
}: {
  task: TodoTask;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      whileHover={{ y: -3 }}
      className="relative rounded-[26px] border border-white/90 bg-white/90 p-5 shadow-lg shadow-blue-100/60"
    >
      <div className="absolute left-0 top-6 h-12 w-1.5 rounded-r-full bg-[#F8C8DC]" />
      <div className="flex gap-4">
        <button
          type="button"
          onClick={onToggle}
          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition ${
            task.completed
              ? "border-[#5AA7E8] bg-[#CFE8FF] text-[#2D7EC2]"
              : "border-slate-200 bg-white text-transparent hover:border-[#F8C8DC]"
          }`}
          aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
          title={task.completed ? "Mark incomplete" : "Mark complete"}
        >
          <Check size={17} />
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className={`text-lg font-black text-slate-950 ${task.completed ? "line-through opacity-55" : ""}`}>
                {task.title}
              </h3>
              {task.description ? <p className="mt-1 text-sm leading-6 text-slate-600">{task.description}</p> : null}
            </div>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={onEdit}
                className="rounded-full p-2 text-slate-500 transition hover:bg-[#CFE8FF] hover:text-slate-950"
                aria-label="Edit task"
                title="Edit task"
              >
                <Pencil size={17} />
              </button>
              <button
                type="button"
                onClick={onDelete}
                className="rounded-full p-2 text-slate-500 transition hover:bg-[#F8C8DC] hover:text-rose-700"
                aria-label="Delete task"
                title="Delete task"
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{task.category}</span>
            <span className={`rounded-full px-3 py-1 capitalize ${priorityStyles[task.priority]}`}>
              {task.priority}
            </span>
            <span className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-slate-600">
              <CalendarDays size={14} />
              {task.dueDate ? format(new Date(`${task.dueDate}T00:00:00`), "MMM d") : "No date"}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
