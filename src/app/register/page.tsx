"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Compass } from "lucide-react";
import { registerSchema, RegisterInput } from "@/lib/validators";
import { Input } from "@/components/ui/FormField";
import Button from "@/components/ui/Button";
import { useAuth } from "@/lib/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });

  async function onSubmit(data: RegisterInput) {
    setServerError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.errors?.email) {
          setError("email", { message: json.errors.email });
        }
        setServerError(json.message || "রেজিস্ট্রেশন ব্যর্থ হয়েছে");
        return;
      }
      await refreshUser();
      router.push("/");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-14 sm:px-6">
      <div className="mb-8 text-center">
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
          <Compass size={22} />
        </span>
        <h1 className="text-2xl font-bold text-navy-700">নতুন অ্যাকাউন্ট তৈরি করুন</h1>
        <p className="mt-1 text-sm text-slate-500">বাংলাদেশের ভ্রমণ কমিউনিটিতে যোগ দিন</p>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="পুরো নাম" placeholder="আপনার নাম" required error={errors.name?.message} {...register("name")} />
          <Input label="ইমেইল" type="email" placeholder="you@example.com" required error={errors.email?.message} {...register("email")} />
          <Input label="পাসওয়ার্ড" type="password" placeholder="••••••••" required error={errors.password?.message} {...register("password")} />
          <Input
            label="পাসওয়ার্ড নিশ্চিত করুন"
            type="password"
            placeholder="••••••••"
            required
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />

          {serverError && <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">{serverError}</p>}

          <Button type="submit" className="w-full" loading={loading}>
            রেজিস্ট্রেশন করুন
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          আগে থেকেই অ্যাকাউন্ট আছে?{" "}
          <Link href="/login" className="font-medium text-primary-700 hover:underline">
            লগইন করুন
          </Link>
        </p>
      </div>
    </div>
  );
}
