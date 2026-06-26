import { useAuth } from "@/src/context/AuthContext";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Home, ListTodo, LogOut, UserRound } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/todo", label: "Tasks", icon: ListTodo },
  { href: "/profile", label: "Profile", icon: UserRound },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, logoutUser } = useAuth();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#F8C8DC_0,#fff7fb_28%,#eef7ff_58%,#ffffff_100%)] text-slate-800">
      <header className="sticky top-0 z-20 border-b border-white/70 bg-white/75 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#CFE8FF] text-[#2D7EC2] shadow-sm">
              <CheckCircle2 size={22} />
            </span>
            PinkBlue Todo
          </Link>
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = router.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition hover:bg-[#CFE8FF]/70 ${
                    active ? "bg-[#F8C8DC] text-slate-950" : "text-slate-600"
                  }`}
                >
                  <Icon size={17} />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
            {user ? (
              <button
                type="button"
                onClick={() => void logoutUser().then(() => router.push("/login"))}
                className="ml-1 rounded-full p-2 text-slate-600 transition hover:bg-[#F8C8DC]/70 hover:text-slate-950"
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut size={18} />
              </button>
            ) : (
              <Link
                href="/login"
                className="ml-1 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                Sign in
              </Link>
            )}
          </nav>
        </div>
      </header>
      <AnimatePresence mode="wait">
        <motion.main
          key={router.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
        >
          {children}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
