'use server'

import { auth } from "@/lib/auth";
import { connectDb } from "@/lib/mongodb";
import { Blacklists, BlacklistType } from "@/models/blacklist.model";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { FilterQuery } from "mongoose";

export const removeFromBlacklist = async (ipAddress?: string, fingerprint?: string) => {
    try {
        const isSuccess = await canDoBlacklistAction("delete");
        if (!isSuccess) {
            return { success: false, message: "Không đủ quyền hạn" };
        }

        if (!ipAddress && !fingerprint) {
            return { success: false, message: "Phải cung cấp IP hoặc fingerprint để xóa" };
        }

        await connectDb();

        const query: FilterQuery<BlacklistType> = {};
        if (ipAddress) query.ipAddress = ipAddress;
        if (fingerprint) query.fingerprint = fingerprint;

        const result = await Blacklists.deleteMany(query);

        if (result.deletedCount === 0) {
            return { success: false, message: "Không tìm thấy dữ liệu phù hợp để xóa" };
        }

        revalidatePath("/admin/settings");
        return { success: true, message: "Đã xóa khỏi danh sách chặn" };
    } catch (error) {
        console.error("Error in removeFromBlacklist:", error);
        return { success: false, message: "Có lỗi xảy ra khi xóa khỏi blacklist" };
    }
};

export const addToBlacklist = async (ipAddress: string, fingerprint?: string) => {
    try {
        const isSuccess = await canDoBlacklistAction("create");
        if (!isSuccess) {
            return { success: false, message: "Không đủ quyền hạn" };
        }
        await connectDb();
        const existingBlacklist = await Blacklists.findOne({ ipAddress, ...(fingerprint ? { fingerprint } : {}) });
        if (existingBlacklist) {
            return { success: false, message: "IP này đã tồn tại trong danh sách chặn" };
        }
        await Blacklists.create({ ipAddress, ...(fingerprint ? { fingerprint } : {}) });
        revalidatePath("/admin/settings");
        return { success: true, message: "Đã thêm IP vào danh sách chặn" };
    } catch (error) {
        console.error("Error in addToBlacklist:", error);
        return { success: false, message: "Có lỗi xảy ra khi thêm IP" };
    }
};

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
