import { Model, Schema, model, models } from 'mongoose';

export interface SettingType extends Document {
    _id: string;
    createdAt: Date;
    updatedAt: Date;
}

const SettingSchema = new Schema({
    siteName: {
        type: String,
        required: true,
    },
    siteLogo: {
        type: String,
        required: true,
    },
    metaTitle: {
        type: String,
        required: true,
    },
    metaDescription: {
        type: String,
        required: true,
    },
    contactPhone: {
        type: String,
        required: true,
    },
    contactEmail: {
        type: String,
        required: false,
    },
    maintenanceMode: {
        type: Boolean,
        required: true,
    },
    minPaymentAmount: {
        type: Number,
        required: true,
    },
    affiliateCommissionRate: {
        type: Number,
        required: true,
    },
},
    {
        timestamps: true,
    }
)

export const Settings = (models.Settings as Model<SettingType>) || model<SettingType>("Settings", SettingSchema)
