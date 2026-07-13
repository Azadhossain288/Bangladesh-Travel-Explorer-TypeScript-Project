"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Input, TextArea } from "@/components/ui/FormField";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Simulated submit — in production this would POST to /api/contact
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-navy-700">যোগাযোগ করুন</h1>
        <p className="mt-3 text-sm text-slate-500">আপনার কোনো প্রশ্ন বা মতামত থাকলে আমাদের জানান</p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="space-y-5">
            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-5 shadow-card">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <MapPin size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">ঠিকানা</p>
                <p className="text-sm text-slate-500">জিন্দাবাজার, সিলেট, বাংলাদেশ</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-5 shadow-card">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <Phone size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">ফোন</p>
                <p className="text-sm text-slate-500">+৮৮০ ১৭০০-০০০০০০</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-5 shadow-card">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <Mail size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">ইমেইল</p>
                <p className="text-sm text-slate-500">hello@travelexplorer.bd</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 size={40} className="mb-3 text-primary" />
                <h3 className="font-semibold text-slate-800">বার্তা পাঠানো হয়েছে!</h3>
                <p className="mt-1 text-sm text-slate-500">আমরা যত দ্রুত সম্ভব আপনার সাথে যোগাযোগ করব।</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="আপনার নাম"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <Input
                  label="ইমেইল"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <TextArea
                  label="বার্তা"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <Button type="submit" loading={loading} className="w-full">
                  <Send size={16} /> বার্তা পাঠান
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
