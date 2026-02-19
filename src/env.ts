import { z } from "zod";

export const envSchema = z.object({
    MONGO_URI: z.string().nonempty(),
    NODE_ENV: z.enum(["development", "production", "test"]),
    NEXT_PUBLIC_APP_URL: z.string().url(),
    BETTER_AUTH_SECRET: z.string(),
    BETTER_AUTH_URL: z.string().url(),
    GOOGLE_CLIENT_ID: z.string(),
    GOOGLE_CLIENT_SECRET: z.string(),
    CLOUDINARY_CLOUD_NAME: z.string(),
    CLOUDINARY_API_KEY: z.string(),
    CLOUDINARY_API_SECRET: z.string(),
    RESEND_KEY: z.string(),
    SENDER_EMAIL: z.string(),
    OTP_SECRET: z.string(),
    BOT_API_KEY: z.string().optional(),
    NEXT_PUBLIC_TAWK_PROPERTY_ID: z.string().optional(),
    NEXT_PUBLIC_TAWK_WIDGET_ID: z.string().optional(),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error("❌ Thiếu biến môi trường:", parsedEnv.error.format());
    throw new Error("⚠️ Dừng ứng dụng do lỗi cấu hình biến môi trường");
}

export const env = parsedEnv.data as z.infer<typeof envSchema>;
