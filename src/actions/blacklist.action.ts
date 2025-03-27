'use server'

import { connectDb } from "@/lib/mongodb";
import { Blacklists, BlacklistType } from "@/models/blacklist.model";
import { revalidatePath } from "next/cache";

export const addToBlacklist = async (ipAddress: string, fingerprint?: string) => {
    try {
        await connectDb();
        await Blacklists.create({ ipAddress, ...(fingerprint ? { fingerprint } : {}) });
        revalidatePath("/admin/settings");
    } catch (error) {
        console.error("Error in addToBlacklist:", error);
    }
};

export const removeFromBlacklist = async (ipAddress: string) => {
    try {
        await connectDb();
        await Blacklists.deleteOne({ ipAddress });
        revalidatePath("/admin/settings");
    } catch (error) {
        console.error("Error in removeFromBlacklist:", error);
    }
}

export const getBlacklist = async () => {
    try {
        await connectDb();
        const blackList = await Blacklists.find({});
        return JSON.parse(JSON.stringify(blackList)) as BlacklistType[];
    } catch (error) {
        console.error("Error in getBlacklist:", error);
        return [];
    }
}