import { Model, Schema, model, models } from 'mongoose';

export interface BlacklistType extends Document {
    _id: string;
    ipAddress: string;
    fingerprint: string;
    createdAt: Date;
    updatedAt: Date;
}

const BlacklistSchema = new Schema<BlacklistType>({
    ipAddress: {
        type: String,
        unique: true,
        required: true,
    },
    fingerprint: {
        type: String,
        required: false,
    }
},
    {
        timestamps: true,
        collection: "blacklists"
    }
)

export const Blacklists = (models.Blacklists as Model<BlacklistType>) || model<BlacklistType>("Blacklists", BlacklistSchema);

