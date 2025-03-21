'use server'

import { OrderInputSchema } from "@/lib/validator"
import { Order } from "@/models/order.model"
import { headers } from "next/headers"
import { ICartProduct, IOrderDetails, IOrderInput } from "@/types"
import { v4 as uuidv4 } from 'uuid';
import { Blacklists } from "@/models/blacklist.model"
import { addToBlacklist } from "./blacklist.action"
import { getFormattedIP } from "@/lib/utils"

export const createOrder = async (
    order: IOrderInput, 
    items: ICartProduct[], 
    totalPrice: number, 
) => {
    try {
        const headersList = await headers()
        const rawIP = headersList.get('x-forwarded-for') || headersList.get('x-real-ip') || 'unknown'
        const ipAddress = getFormattedIP(rawIP);
        const isBlacklisted = await Blacklists.findOne({ ipAddress });
        if (isBlacklisted) {
            return { success: false, message: "Bạn đã bị chặn do có hành vi bất thường! Vui lòng liên hệ Admin" };
        }

        const validation = await OrderInputSchema.safeParseAsync(order);
        if (!validation.success) {
            return { 
                success: false, 
                message: "Invalid order data.", 
                errors: validation.error.flatten() 
            };
        }

        const orderId = `${uuidv4().split('-')[0].toUpperCase()}`;
        const newOrder = await Order.create({
            ...order,
            orderId,
            items,
            totalPrice,
            ipAddress
        });

        const orderCount = await Order.countDocuments({
            createdAt: { $gte: new Date(Date.now() - 20 * 60 * 1000) },
            ipAddress
        });

        if (orderCount > 5) {
            await addToBlacklist(ipAddress);
            return { success: false, message: "Bạn đã bị chặn do có hành vi bất thường. Vui lòng liên hệ Admin" };
        }

        return { 
            success: true, 
            message: "Order created successfully", 
            data: JSON.parse(JSON.stringify(newOrder)) as IOrderDetails 
        };

    } catch (error) {
        console.error(`❌ Failed to create order: `, error);
        return { success: false, message: "Failed to create order." };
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