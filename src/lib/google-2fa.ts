import { env } from "@/env";
import speakeasy from "speakeasy";

export const verifyOTP = (otp: string) => {
    return speakeasy.totp.verify({
        secret: env.OTP_SECRET,
        encoding: "base32",
        token: otp,
        window: 1,
    });
};