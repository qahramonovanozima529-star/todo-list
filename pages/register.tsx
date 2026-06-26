import { AuthCard } from "@/src/components/AuthCard";
import { FormField } from "@/src/components/FormField";
import { Layout } from "@/src/components/Layout";
import { useAuth } from "@/src/context/AuthContext";
import { UserPlus } from "lucide-react";
import { useRouter } from "next/router";
import { useState } from "react";
import { useForm } from "react-hook-form";

type RegisterValues = {
  nickname: string;
  email: string;
  phone: string;
  password: string;
};

export default function Register() {
  const router = useRouter();
  const { registerUser } = useAuth();
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>();

  return (
    <Layout>
      <AuthCard
        title="Create account"
        subtitle="Your profile is saved in Firestore."
        footerText="Already have an account?"
        footerHref="/login"
        footerLink="Sign in"
      >
        <form
          className="space-y-4"
          onSubmit={handleSubmit(async (values) => {
            setError("");
            try {
              await registerUser(values);
              await router.push("/todo");
            } catch {
              setError("Could not create your account. Check the details and try again.");
            }
          })}
        >
          <FormField
            label="Nickname"
            placeholder="Mina"
            registration={register("nickname", { required: "Nickname is required" })}
            error={errors.nickname}
          />
          <FormField
            label="Email"
            type="email"
            placeholder="you@example.com"
            registration={register("email", { required: "Email is required" })}
            error={errors.email}
          />
          <FormField
            label="Phone"
            type="tel"
            placeholder="+1 555 123 4567"
            registration={register("phone", { required: "Phone is required" })}
            error={errors.phone}
          />
          <FormField
            label="Password"
            type="password"
            placeholder="At least 6 characters"
            registration={register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Use at least 6 characters" },
            })}
            error={errors.password}
          />
          {error ? <p className="text-sm font-semibold text-rose-600">{error}</p> : null}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white shadow-lg transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            <UserPlus size={18} />
            {isSubmitting ? "Creating..." : "Sign up"}
          </button>
        </form>
      </AuthCard>
    </Layout>
  );
}
