import { AuthCard } from "@/src/components/AuthCard";
import { FormField } from "@/src/components/FormField";
import { Layout } from "@/src/components/Layout";
import { useAuth } from "@/src/context/AuthContext";
import { LogIn } from "lucide-react";
import { useRouter } from "next/router";
import { useState } from "react";
import { useForm } from "react-hook-form";

type LoginValues = {
  email: string;
  password: string;
};

export default function Login() {
  const router = useRouter();
  const { loginUser } = useAuth();
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>();

  return (
    <Layout>
      <AuthCard
        title="Welcome back"
        subtitle="Sign in to open your synced planner."
        footerText="New here?"
        footerHref="/register"
        footerLink="Create an account"
      >
        <form
          className="space-y-4"
          onSubmit={handleSubmit(async (values) => {
            setError("");
            try {
              await loginUser(values.email, values.password);
              await router.push("/todo");
            } catch {
              setError("Could not sign in with those credentials.");
            }
          })}
        >
          <FormField
            label="Email"
            type="email"
            placeholder="you@example.com"
            registration={register("email", { required: "Email is required" })}
            error={errors.email}
          />
          <FormField
            label="Password"
            type="password"
            placeholder="Your password"
            registration={register("password", { required: "Password is required" })}
            error={errors.password}
          />
          {error ? <p className="text-sm font-semibold text-rose-600">{error}</p> : null}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white shadow-lg transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            <LogIn size={18} />
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </AuthCard>
    </Layout>
  );
}
