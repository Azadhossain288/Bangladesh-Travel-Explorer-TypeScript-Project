import Link from "next/link";
import { PlusCircle } from "lucide-react";

export default function CTASection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-primary-100 bg-primary-50 px-6 py-10 text-center sm:flex-row sm:px-12 sm:text-left">
        <div>
          <h2 className="text-xl font-bold text-navy-700 sm:text-2xl">আজই আপনার ভ্রমণ কাহিনী শেয়ার করুন</h2>
          <p className="mt-2 text-sm text-slate-600">
            আপনার ঘোরা কোনো সুন্দর জায়গা এখনো এখানে নেই? এখনই যোগ করুন এবং অন্যদের সাহায্য করুন।
          </p>
        </div>
        <Link
          href="/spots/add"
          className="flex shrink-0 items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-600"
        >
          <PlusCircle size={18} /> স্পট যোগ করুন
        </Link>
      </div>
    </section>
  );
}
