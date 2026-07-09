"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import AuthShell from "@/components/AuthShell";
import { FormField } from "@/components/FormField";
import { registerSchema, RegisterInput } from "@/lib/validation";
import { useAuthStore } from "@/lib/store";

export default function RegisterPage() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterInput) {
    setServerError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();

      if (!res.ok) {
        setServerError(result.error || "Something went wrong");
        setSubmitting(false);
        return;
      }

      setUser(result.user);
      router.push("/dashboard");
      router.refresh();
    } catch {
      setServerError("Couldn't reach the server. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      title="Join MyBlog"
      subtitle="Create your account and start writing today"
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {serverError && (
          <div className="mb-4 text-sm text-rust-600 bg-rust-50 dark:bg-rust-900/20 border border-rust-200 dark:border-rust-800/40 rounded-lg px-3.5 py-2.5">
            {serverError}
          </div>
        )}
        <FormField
          id="name"
          label="Full name"
          type="text"
          placeholder="Samrina Manahil"
          error={errors.name?.message}
          {...register("name")}
        />
        <FormField
          id="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email")}
        />
        <FormField
          id="password"
          label="Password"
          type="password"
          placeholder="At least 6 characters"
          error={errors.password?.message}
          {...register("password")}
        />
        <FormField
          id="confirmPassword"
          label="Confirm password"
          type="password"
          placeholder="Type it again"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
        <button
          type="submit"
          disabled={submitting}
          className="w-full flex items-center justify-center gap-2 bg-rust-500 hover:bg-rust-600 disabled:opacity-60 text-white font-medium py-2.5 rounded-xl transition-colors mt-2 shadow-soft"
        >
          {submitting && <Loader2 size={15} className="animate-spin" />}
          Create account
        </button>
      </form>
      <p className="text-center text-sm text-sepia mt-5">
        Already have an account?{" "}
        <Link href="/login" className="text-moss-600 dark:text-moss-300 font-medium hover:underline">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
