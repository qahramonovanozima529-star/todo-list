import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

export function FormField({
  label,
  type = "text",
  placeholder,
  registration,
  error,
  as = "input",
}: {
  label: string;
  type?: string;
  placeholder?: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  as?: "input" | "textarea";
}) {
  const className =
    "mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#5AA7E8] focus:ring-4 focus:ring-[#CFE8FF]/70";

  return (
    <label className="block text-sm font-bold text-slate-700">
      {label}
      {as === "textarea" ? (
        <textarea rows={3} placeholder={placeholder} {...registration} className={className} />
      ) : (
        <input type={type} placeholder={placeholder} {...registration} className={className} />
      )}
      {error ? <span className="mt-1 block text-xs text-rose-600">{error.message}</span> : null}
    </label>
  );
}
