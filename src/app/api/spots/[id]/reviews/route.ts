import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Review from "@/models/Review";
import Spot from "@/models/Spot";
import { reviewSchema } from "@/lib/validators";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    if (!mongoose.isValidObjectId(params.id)) {
      return NextResponse.json({ message: "সঠিক স্পট আইডি নয়" }, { status: 400 });
    }
    await connectDB();
    const reviews = await Review.find({ spotId: params.id }).sort({ createdAt: -1 }).lean();

    const data = reviews.map((r: any) => ({
      id: r._id.toString(),
      spotId: r.spotId.toString(),
      userId: r.userId.toString(),
      userName: r.userName,
      rating: r.rating,
      comment: r.comment,
      createdAt: r.createdAt,
    }));

    return NextResponse.json({ data });
  } catch (err) {
    console.error("[reviews:GET]", err);
    return NextResponse.json({ message: "রিভিউ লোড করতে সমস্যা হয়েছে" }, { status: 500 });
  }
}

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = getUserFromRequest(req);
    if (!user) return NextResponse.json({ message: "রিভিউ দিতে লগইন করুন" }, { status: 401 });

    if (!mongoose.isValidObjectId(params.id)) {
      return NextResponse.json({ message: "সঠিক স্পট আইডি নয়" }, { status: 400 });
    }

    const body = await req.json();
    const parsed = reviewSchema.safeParse(body);
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      parsed.error.errors.forEach((e) => {
        errors[e.path[0] as string] = e.message;
      });
      return NextResponse.json({ message: "ভ্যালিডেশন ব্যর্থ হয়েছে", errors }, { status: 400 });
    }

    await connectDB();
    const spot = await Spot.findById(params.id);
    if (!spot) return NextResponse.json({ message: "স্পট খুঁজে পাওয়া যায়নি" }, { status: 404 });

    await Review.create({
      spotId: params.id,
      userId: user.userId,
      userName: user.name,
      rating: parsed.data.rating,
      comment: parsed.data.comment,
    });

    // Recalculate aggregate rating
    const agg = await Review.aggregate([
      { $match: { spotId: spot._id } },
      { $group: { _id: "$spotId", avg: { $avg: "$rating" }, count: { $sum: 1 } } },
    ]);
    const avgRating = agg[0]?.avg ?? 0;
    const reviewCount = agg[0]?.count ?? 0;
    await Spot.findByIdAndUpdate(params.id, { avgRating: Math.round(avgRating * 10) / 10, reviewCount });

    return NextResponse.json({ message: "রিভিউ যোগ হয়েছে" }, { status: 201 });
  } catch (err) {
    console.error("[reviews:POST]", err);
    return NextResponse.json({ message: "রিভিউ যোগ করতে সমস্যা হয়েছে" }, { status: 500 });
  }
}
