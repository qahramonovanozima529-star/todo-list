import Link from "next/link";

export function AuthCard({
  title,
  subtitle,
  children,
  footerText,
  footerHref,
  footerLink,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footerText: string;
  footerHref: string;
  footerLink: string;
}) {
  return (
    <div className="mx-auto grid min-h-[calc(100vh-140px)] max-w-5xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <section className="hidden lg:block">
        <div className="space-y-5">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#2D7EC2]">Plan softly</p>
          <h1 className="text-5xl font-black leading-tight text-slate-950">
            A calm place for busy days.
          </h1>
          <p className="max-w-md text-lg leading-8 text-slate-600">
            Keep tasks, priorities, and upcoming dates in a planner interface that stays light and focused.
          </p>
        </div>
      </section>
      <section className="rounded-[28px] border border-white/80 bg-white/85 p-6 shadow-xl shadow-pink-100/60 backdrop-blur sm:p-8">
        <div className="mb-7">
          <h2 className="text-3xl font-black text-slate-950">{title}</h2>
          <p className="mt-2 text-slate-600">{subtitle}</p>
        </div>
        {children}
        <p className="mt-6 text-center text-sm text-slate-600">
          {footerText}{" "}
          <Link href={footerHref} className="font-bold text-[#2D7EC2] hover:text-slate-950">
            {footerLink}
          </Link>
        </p>
      </section>
    </div>
  );
}
