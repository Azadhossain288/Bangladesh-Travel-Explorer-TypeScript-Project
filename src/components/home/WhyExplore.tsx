import { ShieldCheck, Users2, MapPinned, Sparkles } from "lucide-react";

const features = [
  {
    icon: MapPinned,
    title: "স্থানীয় ও নির্ভুল তথ্য",
    desc: "প্রতিটি স্পটের প্রবেশ ফি, যাতায়াত ও থাকার তথ্য যাচাই করে দেওয়া হয়েছে।",
  },
  {
    icon: Users2,
    title: "কমিউনিটি চালিত",
    desc: "প্রকৃত ভ্রমণকারীদের যোগ করা স্পট ও রিভিউয়ের উপর ভিত্তি করে তথ্য।",
  },
  {
    icon: ShieldCheck,
    title: "নিরাপদ ও নির্ভরযোগ্য",
    desc: "নিরাপদ অথেন্টিকেশন সিস্টেমের মাধ্যমে আপনার ডেটা সুরক্ষিত থাকে।",
  },
  {
    icon: Sparkles,
    title: "সহজ ও দ্রুত খোঁজাখুঁজি",
    desc: "ফিল্টার ও সর্টিং দিয়ে মুহূর্তেই আপনার পছন্দের গন্তব্য খুঁজে নিন।",
  },
];

export default function WhyExplore() {
  return (
    <section className="bg-navy-700 py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">কেন আমাদের সাথে ভ্রমণ পরিকল্পনা করবেন</h2>
          <p className="mt-2 text-sm text-slate-300">আমরা যা কিছু ভিন্নভাবে করি</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-400/20 text-primary-400">
                <f.icon size={22} />
              </span>
              <h3 className="mb-2 font-semibold text-white">{f.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
