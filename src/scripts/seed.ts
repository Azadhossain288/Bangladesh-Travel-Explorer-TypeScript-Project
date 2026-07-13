/**
 * Seeds the database with a demo user, a demo admin, and real Bangladesh
 * travel spots. Run with: npm run seed
 */
import { config } from "dotenv";
import path from "path";

// dotenv's default `dotenv/config` import only looks for a file named
// exactly ".env". Next.js itself knows to read ".env.local", but this
// script runs standalone via `tsx`, so we point dotenv at ".env.local"
// explicitly.
config({ path: path.resolve(process.cwd(), ".env.local") });
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User";
import Spot from "../models/Spot";
import Review from "../models/Review";
import { spotsSeedData } from "../data/spots-seed";

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI is not set. Copy .env.example to .env.local first.");
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB");

  console.log("Clearing existing data...");
  await Promise.all([User.deleteMany({}), Spot.deleteMany({}), Review.deleteMany({})]);

  console.log("Creating demo users...");
  const userPassword = await bcrypt.hash("user1234", 10);
  const adminPassword = await bcrypt.hash("admin1234", 10);

  const demoUser = await User.create({
    name: "রহিম উদ্দিন",
    email: "user@demo.com",
    password: userPassword,
    role: "user",
  });

  const demoAdmin = await User.create({
    name: "Admin",
    email: "admin@demo.com",
    password: adminPassword,
    role: "admin",
  });

  console.log("Seeding travel spots...");
  const spots = await Spot.insertMany(
    spotsSeedData.map((spot, i) => ({
      ...spot,
      createdBy: i % 2 === 0 ? demoUser._id : demoAdmin._id,
    }))
  );

  console.log("Seeding sample reviews...");
  const sampleComments = [
    { rating: 5, comment: "অসাধারণ জায়গা! পরিবার নিয়ে দারুণ সময় কাটিয়েছি।" },
    { rating: 4, comment: "খুব সুন্দর, তবে রাস্তা একটু খারাপ ছিল।" },
    { rating: 5, comment: "ছবির চেয়েও সুন্দর বাস্তবে। অবশ্যই আবার যাব।" },
  ];

  for (const spot of spots) {
    const reviews = sampleComments.map((c, idx) => ({
      spotId: spot._id,
      userId: idx % 2 === 0 ? demoUser._id : demoAdmin._id,
      userName: idx % 2 === 0 ? demoUser.name : demoAdmin.name,
      rating: c.rating,
      comment: c.comment,
    }));
    await Review.insertMany(reviews);
    const avgRating = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
    await Spot.findByIdAndUpdate(spot._id, {
      avgRating: Math.round(avgRating * 10) / 10,
      reviewCount: reviews.length,
    });
  }

  console.log("\n✅ Seed complete!");
  console.log("--------------------------------------");
  console.log("Demo User  → user@demo.com  / user1234");
  console.log("Demo Admin → admin@demo.com / admin1234");
  console.log(`Seeded ${spots.length} spots with reviews.`);
  console.log("--------------------------------------");

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
