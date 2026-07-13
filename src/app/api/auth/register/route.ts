import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { registerSchema } from "@/lib/validators";
import { signToken, AUTH_COOKIE_NAME, AUTH_COOKIE_OPTIONS } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      const errors: Record<string, string> = {};
      parsed.error.errors.forEach((e) => {
        errors[e.path[0] as string] = e.message;
      });
      return NextResponse.json({ message: "ভ্যালিডেশন ব্যর্থ হয়েছে", errors }, { status: 400 });
    }

    const { name, email, password } = parsed.data;
    await connectDB();

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json(
        { message: "এই ইমেইল দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট আছে", errors: { email: "ইমেইল ইতিমধ্যে ব্যবহৃত হয়েছে" } },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: email.toLowerCase(), password: hashedPassword });

    const token = signToken({ userId: user._id.toString(), email: user.email, role: user.role, name: user.name });

    const res = NextResponse.json(
      {
        user: { id: user._id.toString(), name: user.name, email: user.email, role: user.role, createdAt: user.createdAt },
      },
      { status: 201 }
    );
    res.cookies.set(AUTH_COOKIE_NAME, token, AUTH_COOKIE_OPTIONS);
    return res;
  } catch (err) {
    console.error("[register]", err);
    return NextResponse.json({ message: "সার্ভারে সমস্যা হয়েছে, পরে চেষ্টা করুন" }, { status: 500 });
  }
}
