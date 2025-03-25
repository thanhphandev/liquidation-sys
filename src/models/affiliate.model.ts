import { Schema, model, Model, models, Types, Document } from 'mongoose';

// Schema cho lịch sử hoa hồng
export interface CommissionHistoryType {
  orderId: string;
  orderTotal: number;
  commissionAmount: number;
  commissionRate: number;
  customerName: string;
  createdAt: Date;
}

// Schema chính cho cộng tác viên
export interface AffiliateType extends Document {
  _id: string;
  userId: Types.ObjectId;
  referralCode: string;
  totalEarnings: number;
  totalReferrals: number;
  commissionHistory: CommissionHistoryType[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CommissionHistorySchema = new Schema<CommissionHistoryType>({
  orderId: { type: String, required: true },
  orderTotal: { type: Number, required: true },
  commissionAmount: { type: Number, required: true },
  commissionRate: { type: Number, required: true },
  customerName: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const AffiliateSchema = new Schema<AffiliateType>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    referralCode: { type: String, required: true, unique: true },
    totalEarnings: { type: Number, default: 0 },
    totalReferrals: { type: Number, default: 0 },
    commissionHistory: [CommissionHistorySchema],
    isActive: { type: Boolean, default: true }
  },
  {
    timestamps: true,
    collection: 'affiliates'
  }
);

// Tạo index để tìm kiếm nhanh theo mã giới thiệu
AffiliateSchema.index({ referralCode: 1 });

export const Affiliate = (models.Affiliate as Model<AffiliateType>) || model<AffiliateType>('Affiliate', AffiliateSchema);
