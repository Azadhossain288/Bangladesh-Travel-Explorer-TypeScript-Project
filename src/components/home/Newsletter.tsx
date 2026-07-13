"use client";

import { useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary-700 px-6 py-12 text-center text-white sm:px-12">
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
          <Mail size={22} />
        </span>
        <h2 className="text-2xl font-bold sm:text-3xl">নতুন স্পট ও ভ্রমণ টিপস পেতে সাবস্ক্রাইব করুন</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-primary-50">
          প্রতি সপ্তাহে নতুন স্পট, ছাড় ও ভ্রমণ গাইড সরাসরি আপনার ইনবক্সে পাবেন।
        </p>

        {submitted ? (
          <div className="mx-auto mt-6 flex max-w-md items-center justify-center gap-2 rounded-xl bg-white/15 py-3 text-sm font-medium">
            <CheckCircle2 size={18} /> সাবস্ক্রাইব সফল হয়েছে, ধন্যবাদ!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-6 flex max-w-md gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="আপনার ইমেইল দিন"
              className="w-full rounded-xl border-none px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button type="submit" variant="secondary" className="shrink-0">
              সাবস্ক্রাইব
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
