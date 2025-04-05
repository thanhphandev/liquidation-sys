'use server';

import { ISignIn, ISignUp } from "@/types";
import { hash, verify } from "@node-rs/argon2";
import { sha1 } from "@oslojs/crypto/sha1"
import { encodeHexLowerCase } from "@oslojs/encoding";
import { auth } from "@/lib/auth";
import { headers } from 'next/headers';
import { APIError } from "better-call";
import { verifyOTP } from '../lib/google-2fa';

export const checkBreachedPassword = async (password: string) => {
    const hash = encodeHexLowerCase(sha1(new TextEncoder().encode(password)))

    const hashPrefix = hash.slice(0, 5);

    const response = await fetch(`https://api.pwnedpasswords.com/range/${hashPrefix}`);

    const data = await response.text();
    const items = data.split("\n");
    for (const item of items) {
        const hashSuffix = item.slice(0, 35).toLocaleLowerCase();
        if (hash === hashPrefix + hashSuffix) {
            return "pwned"
        }
    }
    return "safe"
}

export async function hashPassword(password: string): Promise<string> {
    return await hash(password, {
        memoryCost: 65536,
        timeCost: 3,
        outputLen: 32,
        parallelism: 1,
    });
}

export async function verifyPassword(hashedPassword: string, inputPassword: string): Promise<boolean> {
    return await verify(hashedPassword, inputPassword);
}

export const signUpAction = async (data: ISignUp) => {
    const passwordStatus = await checkBreachedPassword(data.password);
    if (passwordStatus === "pwned") {
        return { success: false, error: "WEAK_PASSWORD", message: "Mật khẩu không an toàn, hãy chọn mật khẩu khác." };
    }

    if (!verifyOTP(data.otp)) {
        return { success: false, error: "INVALID_OTP", message: "Mã OTP không hợp lệ." };
    }

    return auth.api.signUpEmail({
        body: {
            name: data.name,
            email: data.email,
            password: data.password,
            phone: data.phone
        },
    })
        .then(() => ({
            success: true,
            message: "User created successfully."
        }))
        .catch((err) => {
            if (err.statusCode === 422) {
                return { success: false, error: "USER_EXISTS", message: "Email này đã được đăng ký." };
            }
            return { success: false, error: "UNKNOWN_ERROR", message: "Không thể tạo tài khoản, hãy thử lại sau." };
        });
};


export const loginAction = async (data: ISignIn) => {
    const { email, password } = data;
    try {

        await auth.api.signInEmail({
            body: {
                email,
                password
            },
        });
        return {
            success: true,
            message: "Đăng nhập thành công.",
        };
    } catch (error) {
        if (error instanceof APIError) {
            if (error.body?.code === "INVALID_EMAIL_OR_PASSWORD") {
                return { success: false, message: "Email hoặc mật khẩu không đúng, vui lòng thử lại." };
            }
            if (error.body?.code === "USER_NOT_FOUND") {
                return { success: false, message: "Không tìm thấy tài khoản với email này." };
            }
        }
        return { success: false, message: "Đã xảy ra lỗi trong quá trình đăng nhập. Vui lòng thử lại sau." };
    }
};


export const logOutAction = async () => {
    try {
        await auth.api.signOut({ headers: await headers() });
        return { success: true, message: "Logout successful." };

    } catch (error) {
        console.error(`❌ Failed to logout:`, error);
        return { success: false, message: "Failed to logout." };
    }
}


export const getSession = async () => {
    return await auth.api.getSession({
        headers: await headers()
    })
}

export const getCurrentUser = async () => {
    const session = await getSession();

    if (!session) {
        return null
    }

    return session.user
}

export const changePassword = async ({ newPassword, currentPassword, revokeOtherSessions = true }: { newPassword: string, currentPassword: string, revokeOtherSessions?: boolean }) => {
    try {

        await auth.api.changePassword({
            headers: await headers(),
            body: {
                newPassword,
                currentPassword,
                revokeOtherSessions
            }
        })

        return { success: true, message: "Thay đổi mật khẩu thành công" };
    } catch (error) {
        if (error instanceof APIError) {
            if (error.body?.code === "INVALID_PASSWORD") {
                return { success: false, message: "Mật khẩu hiện tại không đúng, vui lòng thử lại." };
            }
            return { success: false, message: "Lỗi không rõ nguyên nhân" };
        }
        return { success: false, message: "Đã xảy ra lỗi trong quá trình đăng nhập. Vui lòng thử lại sau." };
    }
}

export const forgetPassword = async ({ email }: { email: string }) => {
    try {

        const result = await auth.api.forgetPassword({
            headers: await headers(),
            body: {
                email,
                redirectTo: "/auth/reset-password",
            }
        })
        if(result.status) {
            return { success: true, message: "Đã gửi, vui lòng kiểm tra hộp thư đến" };
        }
        return { success: false, message: "Đã xảy ra lỗi trong quá trình thực thi. Vui lòng thử lại sau." };
    } catch (error) {
        if (error instanceof APIError) {
            console.error(error.body)
            return { success: false, message: "Lỗi không rõ nguyên nhân" };
        }
        return { success: false, message: "Đã xảy ra lỗi trong quá trình thực thi. Vui lòng thử lại sau." };
    }
}

export const resetPassword = async ({ newPassword, token }: { newPassword: string, token: string }) => {
    try {

        const result = await auth.api.resetPassword({
            headers: await headers(),
            body: {
                newPassword,
                token
            }
        })
        if(result.status) {
            return { success: true, message: "Thay đổi mật khẩu thành công" };
        }
        return { success: false, message: "Đã xảy ra lỗi trong quá trình thực thi. Vui lòng thử lại sau." };
    } catch (error) {
        if (error instanceof APIError) {
            console.error(error.body)
            return { success: false, message: "Lỗi không rõ nguyên nhân" };
        }
        return { success: false, message: "Đã xảy ra lỗi trong quá trình thực thi. Vui lòng thử lại sau." };
    }
}
