import { Search } from "lucide-react";

export type TaskFilter = "all" | "active" | "completed";

export function TaskToolbar({
  search,
  onSearchChange,
  filter,
  onFilterChange,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
}) {
  const filters: TaskFilter[] = ["all", "active", "completed"];

  return (
    <section className="flex flex-col gap-3 rounded-[28px] bg-white/80 p-3 shadow-lg shadow-pink-100/60 sm:flex-row sm:items-center sm:justify-between">
      <label className="relative flex-1">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search tasks"
          className="w-full rounded-2xl border border-slate-100 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#5AA7E8] focus:ring-4 focus:ring-[#CFE8FF]/70"
        />
      </label>
      <div className="grid grid-cols-3 rounded-2xl bg-[#CFE8FF]/55 p-1">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onFilterChange(item)}
            className={`rounded-xl px-4 py-2 text-sm font-bold capitalize transition ${
              filter === item ? "bg-white text-slate-950 shadow-sm" : "text-slate-600 hover:text-slate-950"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </section>
  );
}
