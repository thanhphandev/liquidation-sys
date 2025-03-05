import { z } from 'zod';

export const envSchema = z.object({
    MONGO_URI: z.string(),
    NODE_ENV: z.enum(["development", "production", "test"]),
})

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error("❌ Invalid environment variables:", parsedEnv.error.format());
    process.exit(1);
}

export const env = parsedEnv.data;