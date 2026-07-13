import Link from "next/link";
import { MapPinOff } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
        <MapPinOff size={30} />
      </span>
      <h1 className="mb-2 text-2xl font-bold text-navy-700">পেজটি খুঁজে পাওয়া যায়নি</h1>
      <p className="mb-6 text-sm text-slate-500">আপনি যে পেজটি খুঁজছেন সেটি হয়তো সরিয়ে ফেলা হয়েছে বা কখনো ছিল না।</p>
      <Link href="/" className="rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-600">
        হোমে ফিরে যান
      </Link>
    </div>
  );
}
