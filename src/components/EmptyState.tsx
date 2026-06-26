import { ClipboardList } from "lucide-react";

export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="rounded-[28px] border border-dashed border-[#F8C8DC] bg-white/70 px-6 py-12 text-center shadow-lg shadow-pink-100/40">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#CFE8FF] text-[#2D7EC2]">
        <ClipboardList size={28} />
      </div>
      <h3 className="mt-4 text-xl font-black text-slate-950">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{message}</p>
    </div>
  );
}
