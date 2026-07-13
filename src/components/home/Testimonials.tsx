import RatingStars from "@/components/ui/RatingStars";

const testimonials = [
  {
    name: "তানভীর আহমেদ",
    location: "ঢাকা",
    rating: 5,
    comment: "সাজেক ভ্যালি সম্পর্কে এত বিস্তারিত ও সঠিক তথ্য অন্য কোথাও পাইনি। যাতায়াত ও থাকার তথ্য দেখেই পুরো ট্রিপ প্ল্যান করেছি।",
    avatar: "T",
  },
  {
    name: "সাদিয়া ইসলাম",
    location: "চট্টগ্রাম",
    rating: 5,
    comment: "রাতারগুলে যাওয়ার আগে এখানকার রিভিউ পড়ে অনেক সাহায্য হয়েছে। ফিল্টার সিস্টেমটাও দারুণ কাজে দিয়েছে।",
    avatar: "স",
  },
  {
    name: "রাকিবুল হাসান",
    location: "সিলেট",
    rating: 4,
    comment: "নিজের এলাকার মাধবকুণ্ড জলপ্রপাত যোগ করেছিলাম, এখন অনেকে আমার দেওয়া তথ্য দেখে ঘুরতে যাচ্ছে — খুব ভালো লাগছে।",
    avatar: "র",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-navy-700 sm:text-3xl">ভ্রমণকারীরা যা বলছেন</h2>
        <p className="mt-2 text-sm text-slate-500">আমাদের প্ল্যাটফর্ম ব্যবহারকারীদের বাস্তব অভিজ্ঞতা</p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.name} className="flex flex-col rounded-xl border border-slate-100 bg-white p-6 shadow-card">
            <RatingStars rating={t.rating} size={15} />
            <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">&ldquo;{t.comment}&rdquo;</p>
            <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 font-semibold text-primary-700">
                {t.avatar}
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">{t.name}</p>
                <p className="text-xs text-slate-500">{t.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
