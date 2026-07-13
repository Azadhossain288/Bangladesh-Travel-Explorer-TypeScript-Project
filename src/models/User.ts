import mongoose, { Schema, models, model } from "mongoose";

export interface UserDocument extends mongoose.Document {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
  photoURL?: string;
  createdAt: Date;
}

const UserSchema = new Schema<UserDocument>({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  photoURL: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default models.User || model<UserDocument>("User", UserSchema);
