import type { ICollaboratorDetails, CommissionHistoryType, WithdrawalRequestType } from '@/types';
import { Schema, model, Model, models } from 'mongoose';

const CommissionHistorySchema = new Schema<CommissionHistoryType>({
    orderId: { type: String, required: true },
    orderTotal: { type: Number, required: true },
    status: { type: String, enum: ['completed', 'cancelled']},
    commissionAmount: { type: Number, required: true },
    commissionRate: { type: Number, required: true },
    customerName: { type: String, required: true },
    note: { type: String },
    createdAt: { type: Date, default: Date.now }
});

const WithdrawalRequestSchema = new Schema<WithdrawalRequestType>({
    amount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'completed', 'rejected'], default: 'pending' },
    bankInfo: {
        accountNumber: { type: String, required: true },
        bankName: { type: String, required: true },
        accountHolder: { type: String, required: true }
    },
    note: { type: String },
    processedAt: { type: Date },
    processedBy: { type: String },
    createdAt: { type: Date, default: Date.now }
});

const CollaboratorSchema = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        referralCode: { type: String, required: true, unique: true },
        commissionRate: { type: Number },
        balance: { type: Number, default: 0 },
        totalReferrals: { type: Number, default: 0 },
        commissionHistory: [CommissionHistorySchema],
        withdrawalHistory: [WithdrawalRequestSchema],
        bankInfo: {
            accountNumber: { type: String, default: '' },
            bankName: { type: String, default: '' },
            accountHolder: { type: String, default: '' }
        }
    },
    {
        timestamps: true,
        collection: 'collaborators'
    }
);


export const Collaborator = (models.Collaborator as Model<ICollaboratorDetails>) || model<ICollaboratorDetails>('Collaborator', CollaboratorSchema);
