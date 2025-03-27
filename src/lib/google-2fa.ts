import speakeasy from "speakeasy";

export const generateOTPSecret = () => {
    const secret = speakeasy.generateSecret({ length: 20 });
    return { secret: secret.base32};
};

export const verifyOTP = (secret: string, otp: string) => {
    return speakeasy.totp.verify({
        secret,
        encoding: "base32",
        token: otp,
        window: 1,
    });
};