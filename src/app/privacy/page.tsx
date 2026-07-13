export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="mb-2 text-3xl font-bold text-navy-700">প্রাইভেসি পলিসি</h1>
      <p className="mb-10 text-sm text-slate-400">সর্বশেষ হালনাগাদ: জুলাই ২০২৬</p>

      <div className="space-y-8 text-sm leading-relaxed text-slate-600">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-slate-800">১. আমরা যে তথ্য সংগ্রহ করি</h2>
          <p>
            আপনি যখন Bangladesh Travel Explorer-এ রেজিস্ট্রেশন করেন, তখন আমরা আপনার নাম, ইমেইল ঠিকানা এবং পাসওয়ার্ড
            (এনক্রিপ্টেড অবস্থায়) সংগ্রহ করি। আপনি স্পট বা রিভিউ যোগ করলে সেই তথ্যও আমাদের ডেটাবেজে সংরক্ষিত হয়।
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-slate-800">২. তথ্যের ব্যবহার</h2>
          <p>
            সংগৃহীত তথ্য শুধুমাত্র প্ল্যাটফর্মের সেবা প্রদান, অ্যাকাউন্ট নিরাপত্তা নিশ্চিতকরণ এবং ব্যবহারকারীর অভিজ্ঞতা
            উন্নত করার জন্য ব্যবহার করা হয়। আপনার অনুমতি ছাড়া কোনো তৃতীয় পক্ষের কাছে ব্যক্তিগত তথ্য বিক্রি বা শেয়ার করা
            হয় না।
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-slate-800">৩. পাসওয়ার্ড নিরাপত্তা</h2>
          <p>
            আপনার পাসওয়ার্ড bcrypt অ্যালগরিদম দিয়ে হ্যাশ করে সংরক্ষণ করা হয়, ফলে প্লেইন টেক্সট আকারে কখনোই সংরক্ষিত হয়
            না।
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-slate-800">৪. কুকি ব্যবহার</h2>
          <p>
            লগইন সেশন বজায় রাখতে আমরা HttpOnly কুকি ব্যবহার করি, যা আপনার ব্রাউজার থেকে জাভাস্ক্রিপ্টের মাধ্যমে অ্যাক্সেস
            করা যায় না, ফলে অতিরিক্ত নিরাপত্তা নিশ্চিত হয়।
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-slate-800">৫. যোগাযোগ</h2>
          <p>
            প্রাইভেসি সংক্রান্ত কোনো প্রশ্ন থাকলে আমাদের{" "}
            <a href="mailto:hello@travelexplorer.bd" className="text-primary-700 hover:underline">
              hello@travelexplorer.bd
            </a>{" "}
            ঠিকানায় ইমেইল করুন।
          </p>
        </section>
      </div>
    </div>
  );
}
