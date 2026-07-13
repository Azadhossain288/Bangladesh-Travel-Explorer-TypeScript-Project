import mongoose, { Schema, models, model } from "mongoose";
import { SPOT_CATEGORIES, DIVISIONS } from "@/lib/validators";
// Registers the User schema on this connection so any .populate("createdBy")
// call against Spot always resolves — Next.js can otherwise load this file
// in a module context where models/User.ts was never separately imported.
import "@/models/User";

export interface SpotDocument extends mongoose.Document {
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: (typeof SPOT_CATEGORIES)[number];
  division: (typeof DIVISIONS)[number];
  district: string;
  entryFee: number;
  bestTimeToVisit: string;
  howToReach?: string;
  whereToStay?: string;
  images: string[];
  avgRating: number;
  reviewCount: number;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
}

const SpotSchema = new Schema<SpotDocument>({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  shortDescription: { type: String, required: true, maxlength: 160 },
  fullDescription: { type: String, required: true },
  category: { type: String, enum: SPOT_CATEGORIES, required: true },
  division: { type: String, enum: DIVISIONS, required: true },
  district: { type: String, required: true },
  entryFee: { type: Number, required: true, min: 0 },
  bestTimeToVisit: { type: String, required: true },
  howToReach: { type: String },
  whereToStay: { type: String },
  images: { type: [String], required: true, validate: (v: string[]) => v.length > 0 },
  avgRating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
});

SpotSchema.index({ title: "text", district: "text", shortDescription: "text" });
SpotSchema.index({ category: 1, division: 1 });

export default models.Spot || model<SpotDocument>("Spot", SpotSchema);
