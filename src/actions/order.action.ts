'use server'

import { OrderInputSchema } from "@/lib/validator"
import { Order } from "@/models/order.model"
import { ICartProduct, IOrderDetails, IOrderInput } from "@/types"
import { v4 as uuidv4 } from 'uuid';

export const createOrder = async (
    order: IOrderInput, 
    items: ICartProduct[], 
    totalPrice: number, 
) => {
    try {
        const validation = await OrderInputSchema.safeParseAsync(order);
        if (!validation.success) {
            return { 
                success: false, 
                message: "Invalid order data.", 
                errors: validation.error.flatten() 
            };
        }

        const orderId = `ORD-${uuidv4().split('-')[0].toUpperCase()}`;
        const newOrder = await Order.create({
            ...order,
            orderId,
            items,
            totalPrice
        });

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