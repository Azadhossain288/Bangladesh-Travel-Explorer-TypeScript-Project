"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { PlusCircle, ImagePlus, Trash2 } from "lucide-react";
import { spotSchema, SpotInput, SPOT_CATEGORIES, DIVISIONS } from "@/lib/validators";
import { Input, TextArea, Select } from "@/components/ui/FormField";
import Button from "@/components/ui/Button";

const categoryLabels: Record<string, string> = {
  "Hill & Nature": "পাহাড় ও প্রকৃতি",
  Beach: "সমুদ্র সৈকত",
  Historical: "ঐতিহাসিক স্থান",
  Waterfall: "ঝর্ণা",
  "Tea Garden": "চা বাগান",
  "Forest & Wildlife": "বন ও বন্যপ্রাণী",
};

export default function AddSpotPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageUrls, setImageUrls] = useState<string[]>([""]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SpotInput>({ resolver: zodResolver(spotSchema), defaultValues: { images: [] } });

  function updateImageField(index: number, value: string) {
    const next = [...imageUrls];
    next[index] = value;
    setImageUrls(next);
    setValue(
      "images",
      next.filter((u) => u.trim() !== "")
    );
  }

  function addImageField() {
    setImageUrls((prev) => [...prev, ""]);
  }

  function removeImageField(index: number) {
    const next = imageUrls.filter((_, i) => i !== index);
    setImageUrls(next.length ? next : [""]);
    setValue(
      "images",
      next.filter((u) => u.trim() !== "")
    );
  }

  async function onSubmit(data: SpotInput) {
    setServerError("");
    if (!data.images || data.images.length === 0) {
      setServerError("কমপক্ষে একটি ছবির URL দিন");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/spots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.message || "স্পট যোগ করতে সমস্যা হয়েছে");
        return;
      }
      router.push("/spots/manage");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
          <PlusCircle size={22} />
        </span>
        <div>
          <h1 className="text-2xl font-bold text-navy-700">নতুন স্পট যোগ করুন</h1>
          <p className="text-sm text-slate-500">আপনার ঘোরা কোনো সুন্দর জায়গার তথ্য শেয়ার করুন</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
        <Input label="স্পটের নাম (Title)" placeholder="যেমন: জাফলং" required error={errors.title?.message} {...register("title")} />

        <Input
          label="সংক্ষিপ্ত বিবরণ (Short Description)"
          placeholder="কার্ডে দেখানোর জন্য এক লাইনের বিবরণ"
          required
          error={errors.shortDescription?.message}
          {...register("shortDescription")}
        />

        <TextArea
          label="বিস্তারিত বিবরণ (Full Description)"
          rows={5}
          placeholder="স্পট সম্পর্কে বিস্তারিত লিখুন..."
          required
          error={errors.fullDescription?.message}
          {...register("fullDescription")}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="ক্যাটাগরি"
            placeholder="ক্যাটাগরি নির্বাচন করুন"
            required
            error={errors.category?.message}
            options={SPOT_CATEGORIES.map((c) => ({ value: c, label: categoryLabels[c] }))}
            {...register("category")}
          />
          <Select
            label="বিভাগ (Division)"
            placeholder="বিভাগ নির্বাচন করুন"
            required
            error={errors.division?.message}
            options={DIVISIONS.map((d) => ({ value: d, label: d }))}
            {...register("division")}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="জেলা (District)" placeholder="যেমন: সিলেট" required error={errors.district?.message} {...register("district")} />
          <Input
            label="প্রবেশ ফি (৳)"
            type="number"
            placeholder="0"
            required
            error={errors.entryFee?.message}
            {...register("entryFee")}
          />
        </div>

        <Input
          label="সেরা ভ্রমণ সময়"
          placeholder="যেমন: অক্টোবর – মার্চ"
          required
          error={errors.bestTimeToVisit?.message}
          {...register("bestTimeToVisit")}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="কীভাবে যাবেন (ঐচ্ছিক)" placeholder="যাতায়াতের তথ্য" {...register("howToReach")} />
          <Input label="কোথায় থাকবেন (ঐচ্ছিক)" placeholder="থাকার তথ্য" {...register("whereToStay")} />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            ছবির URL <span className="text-red-500">*</span>
          </label>
          <div className="space-y-2">
            {imageUrls.map((url, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={url}
                  onChange={(e) => updateImageField(i, e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-primary"
                />
                {imageUrls.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeImageField(i)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addImageField}
            className="mt-2 flex items-center gap-1.5 text-sm font-medium text-primary-700 hover:underline"
          >
            <ImagePlus size={15} /> আরও একটি ছবি যোগ করুন
          </button>
          {errors.images && <p className="mt-1 text-xs text-red-600">{errors.images.message as string}</p>}
        </div>

        {serverError && <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">{serverError}</p>}

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            বাতিল
          </Button>
          <Button type="submit" loading={loading}>
            স্পট যোগ করুন
          </Button>
        </div>
      </form>
    </div>
  );
}
