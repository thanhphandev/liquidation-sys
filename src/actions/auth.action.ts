'use server';

import { IForgotPassworForm, ISignIn, ISignUp } from "@/types";
import { hash, verify } from "@node-rs/argon2";
import { sha1 } from "@oslojs/crypto/sha1"
import { encodeHexLowerCase } from "@oslojs/encoding";
import { auth } from "@/lib/auth";
import { headers } from 'next/headers';
import { APIError } from "better-call";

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
    try {
        const passwordStatus = await checkBreachedPassword(data.password);
        if (passwordStatus === "pwned") {
            return { success: false, message: "Mật khẩu đã bị rò rỉ, vui lòng chọn mật khẩu khác." };
        }
        await auth.api.signUpEmail({
            body: {
                name: data.name,
                email: data.email,
                password: data.password,
                phone: data.phone
            },
        })

        return {
            success: true,
            message: "User created successfully.",
        };

    } catch (error) {
        console.error(`❌ Failed to create user:`, error);
        return { success: false, message: "Failed to create user." };
    }
}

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
            message: "Login successful.",
        };
    } catch (error) {
        if (error instanceof APIError) {
            if (error.body?.code === "INVALID_EMAIL_OR_PASSWORD") {
                return { success: false, message: "Email hoặc mật khẩu chưa đúng" };
            }
        }
        console.error(`❌ Failed to login:`, error);
        return { success: false, message: "Failed to login." };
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

export const forgotPasswordAction = async (data: IForgotPassworForm) => {
    try {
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
