import mongoose, { Schema, models, model } from "mongoose";

export interface ReviewDocument extends mongoose.Document {
  spotId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  userName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

const ReviewSchema = new Schema<ReviewDocument>({
  spotId: { type: Schema.Types.ObjectId, ref: "Spot", required: true },
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  userName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true, maxlength: 500 },
  createdAt: { type: Date, default: Date.now },
});

ReviewSchema.index({ spotId: 1, createdAt: -1 });

export default models.Review || model<ReviewDocument>("Review", ReviewSchema);
