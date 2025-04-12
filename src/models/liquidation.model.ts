import type { ILiquidationDetail } from '@/types';
import { Schema, model, Model, models, Document } from 'mongoose';

export interface LiquidationType extends Document, ILiquidationDetail {
    _id: string;
    createdAt: Date;
    updatedAt: Date;
}

const LiquidationSchema = new Schema<LiquidationType>(
    {
        liquidationId: { type: String, required: true },
        type: { type: String, enum: ['san_pham', 'tron_goi'], required: true },
        name: { type: String, required: true },
        phone: { type: String, required: true },
        email: { type: String },
        province: { type: String, required: true },
        district: { type: String, required: true },
        address: { type: String },
        product: {
            name: { type: String },
            description: { type: String },
            price: { type: Number },
            quantity: { type: Number },
            media: { type: [String] },
            dimensions: { type: String },
            defects: { type: [String] },
            color: { type: String },
            origin: { type: String },
            material: { type: String },
        },
        status: {
            type: String,
            enum: ['pending', 'completed', 'cancelled'],
            default: 'pending'
        },
        note: { type: String, default: '' },
        ipAddress: { type: String },
        fingerprint: { type: String },
    },
    {
        timestamps: true,
        collection: 'liquidationCustomers'
    }
);

export const LiquidationCustomers = (models.LiquidationCustomers as Model<LiquidationType>) || model<LiquidationType>('LiquidationCustomers', LiquidationSchema);

