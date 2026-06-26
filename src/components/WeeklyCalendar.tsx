import { addDays, format, isSameDay, startOfWeek } from "date-fns";

export function WeeklyCalendar() {
  const today = new Date();
  const monday = startOfWeek(today, { weekStartsOn: 1 });
  const days = Array.from({ length: 7 }, (_, index) => addDays(monday, index));

  return (
    <section className="rounded-[28px] bg-white/85 p-4 shadow-lg shadow-blue-100/70">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-[#2D7EC2]">This week</p>
          <h2 className="text-xl font-black text-slate-950">{format(today, "MMMM yyyy")}</h2>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          const active = isSameDay(day, today);
          return (
            <div
              key={day.toISOString()}
              className={`flex min-h-20 flex-col items-center justify-center rounded-2xl border text-center transition ${
                active
                  ? "border-[#F8C8DC] bg-[#F8C8DC] shadow-md"
                  : "border-slate-100 bg-[#CFE8FF]/45"
              }`}
            >
              <span className="text-xs font-bold uppercase text-slate-500">{format(day, "EEE")}</span>
              <span className="mt-1 text-2xl font-black text-slate-950">{format(day, "d")}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
