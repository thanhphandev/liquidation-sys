import { Model, Schema, model, models } from 'mongoose';

export interface BlacklistType extends Document {
    ipAddress: string,
    createdAt: Date;
    updatedAt: Date;
}

const BlacklistSchema = new Schema({
    ipAddress: {
        type: String,
        unique: true,
        required: true,
    },
},
    {
        timestamps: true,
        _id: false
    }
)

export const Blacklists = (models.Blacklists as Model<BlacklistType>) || model<BlacklistType>("Blacklists", BlacklistSchema);

