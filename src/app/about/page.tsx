import { Compass, Target, Users, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white">
          <Compass size={26} />
        </span>
        <h1 className="text-3xl font-bold text-navy-700">আমাদের সম্পর্কে</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-500">
          বাংলাদেশ ট্রাভেল এক্সপ্লোরার একটি কমিউনিটি-চালিত প্ল্যাটফর্ম, যেখানে দেশের সৌন্দর্য এক জায়গায় খুঁজে পাওয়া যায়।
        </p>
      </div>

      <div className="prose-sm mb-14 space-y-4 text-sm leading-relaxed text-slate-600">
        <p>
          আমাদের লক্ষ্য হলো বাংলাদেশের প্রতিটি কোণায় ছড়িয়ে থাকা পর্যটন স্পটগুলোকে একটি নির্ভরযোগ্য, সহজে ব্যবহারযোগ্য
          প্ল্যাটফর্মে নিয়ে আসা। পাহাড়, সমুদ্র সৈকত, ঝর্ণা, চা বাগান কিংবা ঐতিহাসিক স্থান — যেকোনো ধরনের ভ্রমণ পরিকল্পনায়
          সঠিক তথ্য দিয়ে সাহায্য করাই আমাদের মূল উদ্দেশ্য।
        </p>
        <p>
          ২০২৬ সালে যাত্রা শুরু করা এই প্ল্যাটফর্মে ব্যবহারকারীরা নিজেদের ঘোরা জায়গার তথ্য যোগ করতে পারেন, রিভিউ দিতে
          পারেন এবং অন্যদের অভিজ্ঞতা থেকে শিখতে পারেন। আমরা বিশ্বাস করি, ভ্রমণের সেরা তথ্য আসে প্রকৃত ভ্রমণকারীদের কাছ
          থেকেই।
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {[
          { icon: Target, title: "আমাদের লক্ষ্য", desc: "দেশের প্রতিটি ভ্রমণ স্পট সবার কাছে সহজলভ্য করা।" },
          { icon: Users, title: "কমিউনিটি", desc: "১০০০+ ভ্রমণকারীর অভিজ্ঞতা ও রিভিউয়ের সমন্বয়।" },
          { icon: Heart, title: "আমাদের মূল্যবোধ", desc: "নির্ভুল তথ্য, স্বচ্ছতা ও দায়িত্বশীল পর্যটনের প্রচার।" },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border border-slate-100 bg-white p-6 text-center shadow-card">
            <span className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
              <item.icon size={20} />
            </span>
            <h3 className="mb-1.5 font-semibold text-slate-800">{item.title}</h3>
            <p className="text-sm text-slate-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
