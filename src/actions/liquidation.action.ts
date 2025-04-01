"use server"

import { connectDb } from "@/lib/mongodb";
import { getFormattedIP } from "@/lib/utils";
import { LiquidationInputSchema } from "@/lib/validator";
import { v4 as uuidv4 } from 'uuid';
import { Blacklists } from "@/models/blacklist.model";
import { ILiquidationInfo } from "@/types";
import { headers } from "next/headers";
import { Liquidations } from "@/models/liquidation.model";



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
        const newOrder = await Liquidations.create({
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

