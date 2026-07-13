import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Spot from "@/models/Spot";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user) return NextResponse.json({ message: "লগইন প্রয়োজন" }, { status: 401 });

    await connectDB();
    const spots = await Spot.find({ createdBy: user.userId }).sort({ createdAt: -1 }).lean();

    const data = spots.map((s: any) => ({
      id: s._id.toString(),
      title: s.title,
      shortDescription: s.shortDescription,
      category: s.category,
      division: s.division,
      district: s.district,
      entryFee: s.entryFee,
      images: s.images,
      avgRating: s.avgRating,
      reviewCount: s.reviewCount,
      createdAt: s.createdAt,
    }));

    return NextResponse.json({ data });
  } catch (err) {
    console.error("[my-spots:GET]", err);
    return NextResponse.json({ message: "স্পট লোড করতে সমস্যা হয়েছে" }, { status: 500 });
  }
}
