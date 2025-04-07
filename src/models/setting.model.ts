import type { ISetting } from '@/types';
import { Model, Schema, model, models } from 'mongoose';

export interface SettingType extends Document, ISetting {
    _id: string;
    createdAt: Date;
    updatedAt: Date;
}

const SettingSchema = new Schema({
    siteName: {
        type: String,
        required: false,
    },
    siteLogo: {
        type: String,
        required: false,
    },
    metaTitle: {
        type: String,
        required: false,
    },
    metaDescription: {
        type: String,
        required: false,
    },
    contactPhone: {
        type: String,
        required: false,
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
    banners: [{
        type: String
    }],
    facebookLink: {
        type: String,
        required: false,
    },
    zaloLink: {
        type: String,
        required: false,
    }
},
    {
        timestamps: true,
        collection: "settings"
    }
)

export const Settings = (models.Setting as Model<SettingType>) || model<SettingType>("Setting", SettingSchema)
