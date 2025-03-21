import type { IOrderDetails } from '@/types';
import { Schema, model, Model, models, Types } from 'mongoose';


const OrderSchema = new Schema<IOrderDetails>(
    {
        orderId: { type: String, required: true },
        name: { type: String, required: true },
        phone: { type: String, required: true },
        email: { type: String },
        province: { type: String, required: true },
        district: { type: String, required: true },
        address: { type: String },
        items: [
            {
                _id: { type: Types.ObjectId, required: true, ref: 'products' },
                name: { type: String, required: true },
                slug: { type: String, required: true },
                price: { type: Number, required: true },
                quantity: { type: Number, required: true },
                image: { type: String, required: true },
            },
        ],
        totalPrice: { type: Number, required: true },
        status: { 
            type: String, 
            enum: ['pending', 'completed', 'cancelled'], 
            default: 'pending' 
        },
        referralCode: { type: String },
        note: { type: String, default: '' },
        ipAddress: { type: String },
        fingerprint: { type: String },
    },
    { timestamps: true }
);

export const Order = (models.Orders as Model<IOrderDetails>) || model<IOrderDetails>('Orders', OrderSchema); 
