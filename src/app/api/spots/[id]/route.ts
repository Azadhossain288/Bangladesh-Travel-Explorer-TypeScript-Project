import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Spot from "@/models/Spot";
import Review from "@/models/Review";
// Ensures User's schema is registered before .populate("createdBy") runs.
import "@/models/User";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    if (!mongoose.isValidObjectId(params.id)) {
      return NextResponse.json({ message: "সঠিক স্পট আইডি নয়" }, { status: 400 });
    }
    await connectDB();
    const spot: any = await Spot.findById(params.id).populate("createdBy", "name").lean();
    if (!spot) return NextResponse.json({ message: "স্পট খুঁজে পাওয়া যায়নি" }, { status: 404 });

    return NextResponse.json({
      id: spot._id.toString(),
      title: spot.title,
      shortDescription: spot.shortDescription,
      fullDescription: spot.fullDescription,
      category: spot.category,
      division: spot.division,
      district: spot.district,
      entryFee: spot.entryFee,
      bestTimeToVisit: spot.bestTimeToVisit,
      howToReach: spot.howToReach,
      whereToStay: spot.whereToStay,
      images: spot.images,
      avgRating: spot.avgRating,
      reviewCount: spot.reviewCount,
      createdBy: { id: spot.createdBy?._id?.toString() || "", name: spot.createdBy?.name || "Unknown" },
      createdAt: spot.createdAt,
    });
  } catch (err) {
    console.error("[spot:GET]", err);
    return NextResponse.json({ message: "স্পট লোড করতে সমস্যা হয়েছে" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = getUserFromRequest(req);
    if (!user) return NextResponse.json({ message: "লগইন প্রয়োজন" }, { status: 401 });

    if (!mongoose.isValidObjectId(params.id)) {
      return NextResponse.json({ message: "সঠিক স্পট আইডি নয়" }, { status: 400 });
    }

    await connectDB();
    const spot = await Spot.findById(params.id);
    if (!spot) return NextResponse.json({ message: "স্পট খুঁজে পাওয়া যায়নি" }, { status: 404 });

    const isOwner = spot.createdBy.toString() === user.userId;
    const isAdmin = user.role === "admin";
    if (!isOwner && !isAdmin) {
      return NextResponse.json({ message: "এই স্পট ডিলিট করার অনুমতি নেই" }, { status: 403 });
    }

    await Spot.findByIdAndDelete(params.id);
    await Review.deleteMany({ spotId: params.id });

    return NextResponse.json({ message: "স্পট সফলভাবে ডিলিট হয়েছে" });
  } catch (err) {
    console.error("[spot:DELETE]", err);
    return NextResponse.json({ message: "স্পট ডিলিট করতে সমস্যা হয়েছে" }, { status: 500 });
  }
}
