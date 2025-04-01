import type { ILiquidationInfo } from '@/types';
import { Schema, model, Model, models, Document } from 'mongoose';

export interface LiquidationType extends Document, ILiquidationInfo {
    _id: string;
    createdAt: Date;
    updatedAt: Date;
}

const LiquidationSchema = new Schema(
    {
        liquidationId: { type: String, required: true },
        name: { type: String, required: true },
        phone: { type: String, required: true },
        email: { type: String },
        province: { type: String, required: true },
        district: { type: String, required: true },
        address: { type: String },
        product: {
            name: { type: String, required: true },
            description: { type: String },
            price: { type: Number, required: true },
            quantity: { type: Number, required: true },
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
        collection: 'liquidationCustomer'
    }
);

export const Liquidations = (models.Liquidations as Model<LiquidationType>) || model<LiquidationType>('liquidationCustomer', LiquidationSchema);

