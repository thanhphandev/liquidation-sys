'use server';

import mongoose from "mongoose";
import { env } from "@/env";

const MONGO_URI = env.MONGO_URI;

if (!MONGO_URI) {
  throw new Error("❌ MONGO_URI is not defined in environment variables.");
}

// Biến global để lưu trạng thái kết nối (chỉ dành cho môi trường dev)
let isConnected = false;

export const connectDb = async () => {
  if (isConnected) {
    console.log("✅ MongoDB is already connected.");
    return;
  }

  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    } as mongoose.ConnectOptions);

    isConnected = true;
    console.log("🚀 MongoDB connected successfully.");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    process.exit(1);
  }
};
