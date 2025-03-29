'use server'

import { auth } from "@/lib/auth";
import { connectDb } from "@/lib/mongodb";
import { Blacklists, BlacklistType } from "@/models/blacklist.model";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export const addToBlacklist = async (ipAddress: string, fingerprint?: string) => {
    try {
        const isSuccess = await canDoBlacklistAction("create");
        if (!isSuccess) {
            return { success: false, message: "not have permission" };
        }
        await connectDb();
        await Blacklists.create({ ipAddress, ...(fingerprint ? { fingerprint } : {}) });
        revalidatePath("/admin/settings");
        return { success: true, message: "Đã thêm IP vào danh sách chặn" };
    } catch (error) {
        console.error("Error in addToBlacklist:", error);
        return { success: false, message: "Có lỗi xảy ra khi thêm IP" };
    }
};

export const removeFromBlacklist = async (ipAddress: string) => {
    try {
        const isSuccess = await canDoBlacklistAction("delete");
        if (!isSuccess) {
            return { success: false, message: "not have permission" };
        }
        await connectDb();
        await Blacklists.deleteOne({ ipAddress });
        revalidatePath("/admin/settings");
        return { success: true, message: "Đã xóa IP khỏi danh sách chặn" };
    } catch (error) {
        console.error("Error in removeFromBlacklist:", error);
        return { success: false, message: "Có lỗi xảy ra khi xóa IP" };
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

async function canDoBlacklistAction(action: "create" | "delete") {
    const { success } = await auth.api.userHasPermission({
        headers: await headers(),
        body: {
            permission: {
                blacklist: [action]
            }
        }
    })
    return success;
}
