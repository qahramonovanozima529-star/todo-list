import { FormField } from "@/src/components/FormField";
import { Layout } from "@/src/components/Layout";
import { LoadingSpinner } from "@/src/components/LoadingSpinner";
import { useRequireAuth } from "@/src/context/AuthContext";
import { Save } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

type ProfileValues = {
  nickname: string;
  phone: string;
};

export default function ProfilePage() {
  const { user, profile, loading, updateUserProfile } = useRequireAuth();
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>();

  useEffect(() => {
    if (profile) {
      reset({ nickname: profile.nickname, phone: profile.phone });
    }
  }, [profile, reset]);

  if (loading || !user) {
    return (
      <Layout>
        <LoadingSpinner label="Loading profile" />
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="mx-auto max-w-2xl rounded-[32px] border border-white/80 bg-white/85 p-6 shadow-2xl shadow-blue-100/80 sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#2D7EC2]">Profile</p>
        <h1 className="mt-2 text-4xl font-black text-slate-950">Your planner identity</h1>
        <p className="mt-2 text-slate-600">{user.email}</p>
        <form
          className="mt-8 space-y-4"
          onSubmit={handleSubmit(async (values) => {
            setMessage("");
            await updateUserProfile(values);
            setMessage("Profile updated.");
          })}
        >
          <FormField
            label="Nickname"
            registration={register("nickname", { required: "Nickname is required" })}
            error={errors.nickname}
          />
          <FormField
            label="Phone"
            type="tel"
            registration={register("phone", { required: "Phone is required" })}
            error={errors.phone}
          />
          {message ? <p className="text-sm font-semibold text-emerald-700">{message}</p> : null}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white shadow-lg transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            <Save size={18} />
            {isSubmitting ? "Saving..." : "Save profile"}
          </button>
        </form>
      </section>
    </Layout>
  );
}
