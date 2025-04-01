"use server"

import { connectDb } from "@/lib/mongodb";
import { getFormattedIP } from "@/lib/utils";
import { LiquidationInputSchema } from "@/lib/validator";
import { v4 as uuidv4 } from 'uuid';
import { Blacklists } from "@/models/blacklist.model";
import { ILiquidationDetail, ILiquidationInfo } from "@/types";
import { headers } from "next/headers";
import { LiquidationCustomers } from "@/models/liquidation.model";
import { revalidatePath } from "next/cache";
import { getSession } from "./auth.action";
import mongoose from "mongoose";



export const createLiquidation = async (
    liquidationData: ILiquidationInfo,
    fingerprint: string
) => {
    try {
        await connectDb();

        const headersList = await headers();
        const rawIP = headersList.get("x-forwarded-for") || headersList.get("x-real-ip") || "unknown";
        const ipAddress = getFormattedIP(rawIP);

        const isBlacklisted = await Blacklists.findOne({ $or: [{ ipAddress }, { fingerprint }] });
        if (isBlacklisted) {
            return { success: false, message: "Bạn đã bị chặn do hành vi bất thường! Vui lòng liên hệ Admin." };
        }

        const validation = await LiquidationInputSchema.safeParseAsync(liquidationData);
        if (!validation.success) {
            return {
                success: false,
                message: "Dữ liệu không hợp lệ!",
                errors: validation.error.flatten()
            };
        }

        const liquidationId = uuidv4().replace(/\D/g, "").slice(0, 8);
        const newOrder = await LiquidationCustomers.create({
            ...liquidationData,
            liquidationId,
            ipAddress,
            fingerprint
        });

        return {
            success: true,
            message: "Đơn hàng thanh lí đã được tạo thành công.",
            data: JSON.parse(JSON.stringify(newOrder)) as ILiquidationInfo 
        };

    } catch (error) {
        console.error("❌ Lỗi khi tạo đơn hàng thanh lí:", error);
        return { success: false, message: "Không thể tạo đơn hàng thanh lí!" };
    }
};

export const getLiquidations = async () => {
    try {
        await connectDb();

        const orders = await LiquidationCustomers.find().sort({ createdAt: -1 }).lean()
        return JSON.parse(JSON.stringify(orders)) as ILiquidationDetail[]
    } catch (error) {
        console.log(`❌ Failed to get orders: `, error)
        return []
    }
}

export const getLiquidationById = async (id: string) => {
    try {
        const order = await LiquidationCustomers.findById(id).lean()
        if(!order){
            return null
        }
        return JSON.parse(JSON.stringify(order)) as ILiquidationDetail 
    } catch (error) {
        console.log(`❌ Failed to get orders: `, error)
        return null
    }
}

export const updateLiquidationStatus = async (id: string, updatedStatus: ILiquidationDetail["status"]) => {
    try {
        await connectDb();
        
        const updatedOrder = await LiquidationCustomers
            .findByIdAndUpdate(id, { status: updatedStatus }, { new: true }).lean();

        revalidatePath(`/admin/transactions/${id}`);
        return { success: true, data: JSON.parse(JSON.stringify(updatedOrder)) as ILiquidationDetail};
    } catch (error) {
        console.error(`❌ Failed to update order status:`, error);
        return { success: false, message: "Failed to update order status." };
    }
};


export const deleteLiquidation = async (liquidationId: string) => {
    try {

        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create a category." };
        }

        if (!mongoose.Types.ObjectId.isValid(liquidationId)) {
            return { success: false, message: "Invalid product ID." };
        }

        await connectDb();

        const deletedEntiy = await LiquidationCustomers.findByIdAndDelete(liquidationId);
        if (!deletedEntiy) {
            return { success: false, message: "Product not found." };
        }

        revalidatePath('/admin/products/list');
        return { success: true, message: 'Product deleted successfully' };
    } catch (error) {
        console.log(`Failed to delete product: `, error);
        return { success: false, message: "Failed to delete product." };
    }
};
