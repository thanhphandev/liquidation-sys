import { z } from 'zod';

export const envSchema = z.object({
    MONGO_URI: z.string(),
    NODE_ENV: z.enum(["development", "production", "test"]),
    CLOUDINARY_CLOUD_NAME: z.string(),
    CLOUDINARY_API_KEY: z.string(),
    CLOUDINARY_API_SECRET: z.string(),
    NEXT_PUBLIC_GATEWAY_URL: z.string(),
    PINATA_JWT: z.string(),
})

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error("❌ Thiếu sót khi cấu hình biến môi trường:", parsedEnv.error.format());
    process.exit(1);
}

export const env = parsedEnv.data;