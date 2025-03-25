'use server'

import { OrderInputSchema } from "@/lib/validator"
import { Order } from "@/models/order.model"
import { headers } from "next/headers"
import { ICartProduct, IOrderDetails, IOrderInput } from "@/types"
import { v4 as uuidv4 } from 'uuid';
import { Blacklists } from "@/models/blacklist.model"
import { addToBlacklist } from "./blacklist.action"
import { getFormattedIP } from "@/lib/utils"
import { connectDb } from "@/lib/mongodb"
import { revalidatePath } from "next/cache"
import { Product } from "@/models/product.model"
// import { processAffiliateCommission } from './affiliate.action';

export const createOrder = async (
    order: IOrderInput,
    items: ICartProduct[],
    totalPrice: number,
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

        const validation = await OrderInputSchema.safeParseAsync(order);
        if (!validation.success) {
            return {
                success: false,
                message: "Dữ liệu không hợp lệ!",
                errors: validation.error.flatten()
            };
        }

        // 4️⃣ Kiểm tra số đơn hàng được tạo trong 15 phút qua từ cùng IP, fingerprint, phone hoặc email
        const orderCount = await Order.countDocuments({
            createdAt: { $gte: new Date(Date.now() - 15 * 60 * 1000) },
            $or: [
                { ipAddress },
                { fingerprint },
                { phone: order.phone },
                { email: order.email }
            ]
        });

        if (orderCount > 3) {
            await addToBlacklist(ipAddress, fingerprint);
            return { success: false, message: "Bạn đã bị chặn do có hành vi bất thường. Vui lòng liên hệ Admin." };
        }

        // 5️⃣ Tạo đơn hàng mới
        const orderId = uuidv4().replace(/\D/g, "").slice(0, 8);
        const newOrder = await Order.create({
            ...order,
            orderId,
            items,
            totalPrice,
            ipAddress,
            fingerprint
        });

        return {
            success: true,
            message: "Đơn hàng đã được tạo thành công.",
            data: JSON.parse(JSON.stringify(newOrder)) as IOrderDetails
        };

    } catch (error) {
        console.error("❌ Lỗi khi tạo đơn hàng:", error);
        return { success: false, message: "Không thể tạo đơn hàng!" };
    }
};


export const getOrders = async () => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 }).lean()
        return JSON.parse(JSON.stringify(orders)) as IOrderDetails[]
    } catch (error) {
        console.log(`❌ Failed to get orders: `, error)
        return []
    }
}

export const getOrderById = async (id: string) => {
    try {
        const order = await Order.findById(id).lean()
        if(!order){
            return null
        }
        return JSON.parse(JSON.stringify(order)) as IOrderDetails
    } catch (error) {
        console.log(`❌ Failed to get orders: `, error)
        return null
    }
}

/// FIX
export const updateOrderStatus = async (id: string, updatedStatus: IOrderDetails["status"], items: IOrderDetails["items"]) => {
    try {
        
        await connectDb();
        
        // const previousOrder = await Order.findById(id).lean();
        const updatedOrder = await Order.findByIdAndUpdate(id, { status: updatedStatus }, { new: true });

        if (updatedStatus === "completed") {
            for (const item of items) {
                await Product.findByIdAndUpdate(item._id, {
                    $inc: { quantity: -item.quantity }
                });
            }
            
            // Nếu đơn hàng được cập nhật thành completed, xử lý hoa hồng cho cộng tác viên
            // if (previousOrder?.status !== 'completed' && updatedOrder.referralCode) {
            //     await processAffiliateCommission(JSON.parse(JSON.stringify(updatedOrder)));
            // }
        }

        revalidatePath(`/admin/transactions/${id}`);
        return { success: true, data: JSON.parse(JSON.stringify(updatedOrder)) as IOrderDetails };
    } catch (error) {
        console.error(`❌ Failed to update order status:`, error);
        return { success: false, message: "Failed to update order status." };
    }
};