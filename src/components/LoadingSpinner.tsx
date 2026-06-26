export function LoadingSpinner({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex min-h-[240px] items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-slate-600">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#F8C8DC] border-t-[#5AA7E8]" />
        <span className="text-sm font-medium">{label}</span>
      </div>
    </div>
  );
}
