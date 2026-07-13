import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().min(2, "নাম কমপক্ষে ২ অক্ষরের হতে হবে").max(60),
    email: z.string().email("সঠিক ইমেইল দিন"),
    password: z.string().min(6, "পাসওয়ার্ড কমপক্ষে ৬ ক্যারেক্টার হতে হবে"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "পাসওয়ার্ড মিলছে না",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().email("সঠিক ইমেইল দিন"),
  password: z.string().min(1, "পাসওয়ার্ড দিন"),
});

export const SPOT_CATEGORIES = [
  "Hill & Nature",
  "Beach",
  "Historical",
  "Waterfall",
  "Tea Garden",
  "Forest & Wildlife",
] as const;

export const DIVISIONS = [
  "Sylhet",
  "Chattogram",
  "Dhaka",
  "Khulna",
  "Rajshahi",
  "Rangpur",
  "Barishal",
  "Mymensingh",
] as const;

export const spotSchema = z.object({
  title: z.string().min(3, "টাইটেল কমপক্ষে ৩ অক্ষরের হতে হবে").max(100),
  shortDescription: z.string().min(10, "সংক্ষিপ্ত বিবরণ কমপক্ষে ১০ অক্ষরের হতে হবে").max(160),
  fullDescription: z.string().min(30, "বিস্তারিত বিবরণ কমপক্ষে ৩০ অক্ষরের হতে হবে"),
  category: z.enum(SPOT_CATEGORIES, { errorMap: () => ({ message: "ক্যাটাগরি নির্বাচন করুন" }) }),
  division: z.enum(DIVISIONS, { errorMap: () => ({ message: "বিভাগ নির্বাচন করুন" }) }),
  district: z.string().min(2, "জেলার নাম দিন"),
  entryFee: z.coerce.number().min(0, "সঠিক ফি দিন"),
  bestTimeToVisit: z.string().min(2, "সেরা সময় উল্লেখ করুন"),
  howToReach: z.string().optional(),
  whereToStay: z.string().optional(),
  images: z.array(z.string().url("সঠিক ইমেজ URL দিন")).min(1, "কমপক্ষে একটি ছবি দিন"),
});

export const reviewSchema = z.object({
  rating: z.coerce.number().min(1).max(5),
  comment: z.string().min(5, "মন্তব্য কমপক্ষে ৫ অক্ষরের হতে হবে").max(500),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type SpotInput = z.infer<typeof spotSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
