'use server'

import { connectDb } from "@/lib/mongodb";
import { User } from "@/models/user.model";
import { IUser } from "@/types";

export const getAllUsers = async () => {
    try {
        await connectDb();
        const users = await User.find().lean();
        return JSON.parse(JSON.stringify(users)) as IUser[]

    } catch (error) {
        console.error(`❌ Failed to get all users:`, error);
        return [];
    }
};


