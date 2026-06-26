import type { TaskFormValues, TodoTask } from "@/src/types";
import { AnimatePresence, motion } from "framer-motion";
import { Save, X } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FormField } from "./FormField";

const categories = ["Personal", "Work", "Study", "Health", "Home"];

export function TodoForm({
  initialTask,
  onSubmit,
  onCancel,
}: {
  initialTask?: TodoTask | null;
  onSubmit: (values: TaskFormValues) => Promise<void>;
  onCancel?: () => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    defaultValues: {
      title: "",
      description: "",
      category: "Personal",
      priority: "medium",
      dueDate: "",
    },
  });

  useEffect(() => {
    if (initialTask) {
      reset({
        title: initialTask.title,
        description: initialTask.description,
        category: initialTask.category,
        priority: initialTask.priority,
        dueDate: initialTask.dueDate,
      });
    }
  }, [initialTask, reset]);

  return (
    <motion.form
      layout
      onSubmit={handleSubmit(async (values) => {
        await onSubmit(values);
        if (!initialTask) {
          reset({ title: "", description: "", category: "Personal", priority: "medium", dueDate: "" });
        }
      })}
      className="rounded-[28px] border border-white/90 bg-white/90 p-5 shadow-xl shadow-pink-100/70"
    >
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-black text-slate-950">{initialTask ? "Edit task" : "New task"}</h2>
        <AnimatePresence>
          {onCancel ? (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-950"
              aria-label="Cancel edit"
              title="Cancel edit"
            >
              <X size={18} />
            </button>
          ) : null}
        </AnimatePresence>
      </div>
      <div className="space-y-4">
        <FormField
          label="Title"
          placeholder="Plan tomorrow's focus"
          registration={register("title", { required: "Task title is required" })}
          error={errors.title}
        />
        <FormField
          label="Description"
          placeholder="Notes, links, or tiny details"
          registration={register("description")}
          error={errors.description}
          as="textarea"
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-sm font-bold text-slate-700">
            Category
            <select {...register("category")} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#5AA7E8] focus:ring-4 focus:ring-[#CFE8FF]/70">
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-bold text-slate-700">
            Priority
            <select {...register("priority")} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#5AA7E8] focus:ring-4 focus:ring-[#CFE8FF]/70">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <FormField
            label="Due date"
            type="date"
            registration={register("dueDate", { required: "Due date is required" })}
            error={errors.dueDate}
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white shadow-lg shadow-slate-200 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save size={18} />
          {isSubmitting ? "Saving..." : initialTask ? "Save task" : "Create task"}
        </button>
      </div>
    </motion.form>
  );
}
