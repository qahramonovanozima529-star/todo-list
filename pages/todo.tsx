import { EmptyState } from "@/src/components/EmptyState";
import { Layout } from "@/src/components/Layout";
import { LoadingSpinner } from "@/src/components/LoadingSpinner";
import { TaskCard } from "@/src/components/TaskCard";
import { TaskFilter, TaskToolbar } from "@/src/components/TaskToolbar";
import { TodoForm } from "@/src/components/TodoForm";
import { WeeklyCalendar } from "@/src/components/WeeklyCalendar";
import { useRequireAuth } from "@/src/context/AuthContext";
import { createTask, deleteTask, subscribeToUserTasks, toggleTask, updateTask } from "@/src/lib/tasks";
import type { TaskFormValues, TodoTask } from "@/src/types";
import { AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

export default function TodoPage() {
  const { user, loading } = useRequireAuth();
  const [tasks, setTasks] = useState<TodoTask[]>([]);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [editingTask, setEditingTask] = useState<TodoTask | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    return subscribeToUserTasks(
      user.uid,
      (nextTasks) => {
        setTasks(nextTasks);
        setTasksLoading(false);
      },
      () => {
        setError("Could not load tasks. Firestore may need an index for userId and createdAt.");
        setTasksLoading(false);
      },
    );
  }, [user]);

  const visibleTasks = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesSearch =
        !normalizedSearch ||
        [task.title, task.description, task.category].some((value) =>
          value.toLowerCase().includes(normalizedSearch),
        );
      const matchesFilter =
        filter === "all" || (filter === "active" && !task.completed) || (filter === "completed" && task.completed);
      return matchesSearch && matchesFilter;
    });
  }, [filter, search, tasks]);

  if (loading || !user) {
    return (
      <Layout>
        <LoadingSpinner label="Checking your session" />
      </Layout>
    );
  }

  async function handleSubmit(values: TaskFormValues) {
    if (!user) return;
    if (editingTask) {
      await updateTask(editingTask.id, values);
      setEditingTask(null);
      return;
    }
    await createTask(user.uid, values);
  }

  return (
    <Layout>
      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <aside className="space-y-5">
          <WeeklyCalendar />
          <TodoForm initialTask={editingTask} onSubmit={handleSubmit} onCancel={editingTask ? () => setEditingTask(null) : undefined} />
        </aside>
        <section className="space-y-5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#2D7EC2]">Planner timeline</p>
            <h1 className="mt-2 text-4xl font-black text-slate-950">Today&apos;s tasks</h1>
          </div>
          <TaskToolbar search={search} onSearchChange={setSearch} filter={filter} onFilterChange={setFilter} />
          {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</p> : null}
          {tasksLoading ? (
            <LoadingSpinner label="Syncing tasks" />
          ) : visibleTasks.length ? (
            <div className="space-y-4">
              <AnimatePresence>
                {visibleTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={() => void toggleTask(task)}
                    onEdit={() => setEditingTask(task)}
                    onDelete={() => {
                      if (window.confirm(`Delete "${task.title}"?`)) {
                        void deleteTask(task.id);
                      }
                    }}
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <EmptyState
              title={tasks.length ? "No matching tasks" : "No tasks yet"}
              message={
                tasks.length
                  ? "Try a different search or filter to bring tasks back into view."
                  : "Create your first task and it will appear here in realtime."
              }
            />
          )}
        </section>
      </div>
    </Layout>
  );
}
