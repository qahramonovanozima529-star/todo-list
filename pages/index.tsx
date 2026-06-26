import { Layout } from "@/src/components/Layout";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Sparkles, TimerReset } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <Layout>
      <section className="grid min-h-[calc(100vh-120px)] items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-bold uppercase tracking-[0.24em] text-[#2D7EC2]"
          >
            Soft planner workspace
          </motion.p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black leading-tight text-slate-950 sm:text-6xl">
            Organize your week with calm, colorful focus.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Create tasks, track priorities, and keep your personal planner synced securely with Firebase.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/todo"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-3 font-bold text-white shadow-xl shadow-slate-200 transition hover:-translate-y-0.5 hover:shadow-2xl"
            >
              Open planner
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 font-bold text-slate-950 shadow-lg shadow-pink-100 transition hover:-translate-y-0.5"
            >
              Create account
            </Link>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="rounded-[32px] border border-white/80 bg-white/85 p-5 shadow-2xl shadow-blue-100/80"
        >
          <div className="grid gap-4">
            {[
              { icon: CalendarCheck, title: "Weekly rhythm", text: "Mon-Sun header keeps your day anchored." },
              { icon: TimerReset, title: "Realtime sync", text: "Firestore updates appear as soon as they change." },
              { icon: Sparkles, title: "Gentle motion", text: "Tiny Framer Motion touches keep the planner lively." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[24px] bg-[#CFE8FF]/45 p-5">
                  <Icon className="text-[#2D7EC2]" size={26} />
                  <h2 className="mt-3 text-lg font-black text-slate-950">{item.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}
