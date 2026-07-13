import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Spot from "@/models/Spot";
// Imported so its schema is registered on this connection before we
// .populate("createdBy") below — otherwise Mongoose throws
// MissingSchemaError in Next.js's per-route module isolation.
import "@/models/User";
import { spotSchema } from "@/lib/validators";
import { getUserFromRequest } from "@/lib/auth";

// GET /api/spots?search=&category=&division=&minFee=&maxFee=&minRating=&sort=&page=&limit=
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);

    const search = searchParams.get("search")?.trim();
    const category = searchParams.get("category");
    const division = searchParams.get("division");
    const minFee = searchParams.get("minFee");
    const maxFee = searchParams.get("maxFee");
    const minRating = searchParams.get("minRating");
    const sort = searchParams.get("sort") || "newest";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(24, Math.max(1, parseInt(searchParams.get("limit") || "12", 10)));

    const query: Record<string, unknown> = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { district: { $regex: search, $options: "i" } },
        { shortDescription: { $regex: search, $options: "i" } },
      ];
    }
    if (category) query.category = category;
    if (division) query.division = division;
    if (minFee || maxFee) {
      query.entryFee = {
        ...(minFee ? { $gte: Number(minFee) } : {}),
        ...(maxFee ? { $lte: Number(maxFee) } : {}),
      };
    }
    if (minRating) query.avgRating = { $gte: Number(minRating) };

    const sortMap: Record<string, Record<string, 1 | -1>> = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      rating_desc: { avgRating: -1 },
      price_asc: { entryFee: 1 },
      price_desc: { entryFee: -1 },
    };
    const sortOption = sortMap[sort] || sortMap.newest;

    const totalItems = await Spot.countDocuments(query);
    const totalPages = Math.max(1, Math.ceil(totalItems / limit));

    const spots = await Spot.find(query)
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("createdBy", "name")
      .lean();

    const data = spots.map((s: any) => ({
      id: s._id.toString(),
      title: s.title,
      shortDescription: s.shortDescription,
      fullDescription: s.fullDescription,
      category: s.category,
      division: s.division,
      district: s.district,
      entryFee: s.entryFee,
      bestTimeToVisit: s.bestTimeToVisit,
      howToReach: s.howToReach,
      whereToStay: s.whereToStay,
      images: s.images,
      avgRating: s.avgRating,
      reviewCount: s.reviewCount,
      createdBy: { id: s.createdBy?._id?.toString() || "", name: s.createdBy?.name || "Unknown" },
      createdAt: s.createdAt,
    }));

    return NextResponse.json({ data, page, totalPages, totalItems });
  } catch (err) {
    console.error("[spots:GET]", err);
    return NextResponse.json({ message: "স্পট লোড করতে সমস্যা হয়েছে" }, { status: 500 });
  }
}

// POST /api/spots  (protected)
export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ message: "লগইন প্রয়োজন" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = spotSchema.safeParse(body);
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      parsed.error.errors.forEach((e) => {
        errors[e.path[0] as string] = e.message;
      });
      return NextResponse.json({ message: "ভ্যালিডেশন ব্যর্থ হয়েছে", errors }, { status: 400 });
    }

    await connectDB();
    const spot = await Spot.create({ ...parsed.data, createdBy: user.userId });

    return NextResponse.json({ id: spot._id.toString(), message: "স্পট সফলভাবে যোগ হয়েছে" }, { status: 201 });
  } catch (err) {
    console.error("[spots:POST]", err);
    return NextResponse.json({ message: "স্পট যোগ করতে সমস্যা হয়েছে" }, { status: 500 });
  }
}
