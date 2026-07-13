"use client";

import { useState, Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Compass, Mail, Lock, Sparkles } from "lucide-react";
import { loginSchema, LoginInput } from "@/lib/validators";
import { Input } from "@/components/ui/FormField";
import Button from "@/components/ui/Button";
import { useAuth } from "@/lib/AuthContext";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refreshUser } = useAuth();
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(data: LoginInput) {
    setServerError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.message || "লগইন ব্যর্থ হয়েছে");
        return;
      }
      await refreshUser();
      router.push(searchParams.get("redirect") || "/");
    } finally {
      setLoading(false);
    }
  }

  function fillDemo() {
    setValue("email", "user@demo.com");
    setValue("password", "user1234");
  }

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-14 sm:px-6">
      <div className="mb-8 text-center">
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
          <Compass size={22} />
        </span>
        <h1 className="text-2xl font-bold text-navy-700">আবার স্বাগতম</h1>
        <p className="mt-1 text-sm text-slate-500">আপনার অ্যাকাউন্টে লগইন করুন</p>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
        <button
          onClick={fillDemo}
          type="button"
          className="mb-5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-primary-300 bg-primary-50 py-2.5 text-sm font-medium text-primary-700 hover:bg-primary-100"
        >
          <Sparkles size={15} /> Demo Login (অটো-ফিল)
        </button>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="ইমেইল" type="email" placeholder="you@example.com" required error={errors.email?.message} {...register("email")} />
          <Input label="পাসওয়ার্ড" type="password" placeholder="••••••••" required error={errors.password?.message} {...register("password")} />

          {serverError && <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">{serverError}</p>}

          <Button type="submit" className="w-full" loading={loading}>
            লগইন করুন
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          অ্যাকাউন্ট নেই?{" "}
          <Link href="/register" className="font-medium text-primary-700 hover:underline">
            রেজিস্ট্রেশন করুন
          </Link>
        </p>
      </div>

      <p className="mt-5 text-center text-xs text-slate-400">
        Demo Admin: admin@demo.com / admin1234
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
