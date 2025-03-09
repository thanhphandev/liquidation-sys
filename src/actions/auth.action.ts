'use server';

import { connectDb } from "@/lib/mongodb";
import { User } from "@/models/user.model";
import { ISignIn, ISignUp } from "@/types";
import { hash, verify } from "@node-rs/argon2";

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
        const hashedPassword = await hashPassword(data.password);
        const newUserData = {
            ...data,
            password: hashedPassword,
        }
        await User.create(newUserData);
        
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
        console.log(user);
        if (!user) {
            return { success: false, message: "Email hoặc mật khẩu không chính xác." };
        }

        const isValid = await verifyPassword(user.password, password);
        console.log(isValid);
        if (!isValid) {
            return { success: false, message: "Email hoặc mật khẩu không chính xác." };
        }


        return {
            success: true,
            message: "Login successful.",
        };
    } catch (error) {
        console.error(`❌ Failed to login:`, error);
        return { success: false, message: "Failed to login." };
    }
};