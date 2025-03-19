'use server';

import { connectDb } from "@/lib/mongodb";
import { createSession, verifySession, deleteSession } from '@/lib/session';
import { User } from "@/models/user.model";
import { ISignIn, ISignUp, IUser } from "@/types";
import { hash, verify } from "@node-rs/argon2";
import { sha1 } from "@oslojs/crypto/sha1"
import { encodeHexLowerCase } from "@oslojs/encoding";
import { getUserById } from "./user.action";

type Result<T> = {
    success: boolean,
    message?: string,
    data?: T
}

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
        await connectDb();

        const existingUser = await User.findOne({
            email: data.email,
        }).lean();

        if (existingUser) {
            return { success: false, message: " Người dùng đã tồn tại! thử email khác" };
        }
        const passwordStatus = await checkBreachedPassword(data.password);
        if (passwordStatus === "pwned") {
            return { success: false, message: "Mật khẩu đã bị rò rỉ, vui lòng chọn mật khẩu khác." };
        }

        const hashedPassword = await hashPassword(data.password);
        const newUserData = {
            ...data,
            password: hashedPassword,
        }
        const user = await User.create(newUserData);

        await createSession(user._id, user.email, user.role);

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
        await connectDb();

        const user = await User.findOne({ email });

        if (!user) {
            return { success: false, message: "Email hoặc mật khẩu không chính xác." };
        }

        const isValid = await verifyPassword(user.password, password);

        if (!isValid) {
            return { success: false, message: "Email hoặc mật khẩu không chính xác." };
        }

        await createSession(user._id, user.email, user.role);

        return {
            success: true,
            message: "Login successful.",
        };
    } catch (error) {
        console.error(`❌ Failed to login:`, error);
        return { success: false, message: "Failed to login." };
    }
};


export const logOutAction = async () => {
    try {
        const session = await getSession();
        if (!session) {
            return { success: false, message: "Invalid action." };
        }
        await deleteSession();
        return { success: true, message: "Logout successful." };

    } catch (error) {
        console.error(`❌ Failed to logout:`, error);
        return { success: false, message: "Failed to logout." };
    }
}

export const getSession = async () => {
    const session = await verifySession();
    if (!session) {
        return null
    }
    return session
}

export const getCurrentUser = async (): Promise<Result<IUser>> => {
    const session = await getSession();

    if (!session) {
        console.error("Lỗi không lấy được session hiện tại")
        return { success: false, message: "Lỗi không lấy được session hiện tại" };
    }

    const result = await getUserById(session.userId);

    if (!result.success || !result.data) {
        console.error("Lỗi không lấy được thông tin người dùng")
        return { success: false, message: "Lỗi không lấy được thông tin người dùng" };
    }

    return {
        success: true,
        message: "Lấy thông tin người dùng thành công",
        data: result.data
    };
}
