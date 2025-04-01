import { env } from "@/env";
import speakeasy from "speakeasy";

export const verifyOTP = (secret: string) => {
    return speakeasy.totp.verify({
        secret,
        encoding: "base32",
        token: env.OTP_SECRET,
        window: 1,
    });
};