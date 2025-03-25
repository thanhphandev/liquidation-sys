import { IUserInput } from '@/types';
import { Document, Schema, model, Model, models } from 'mongoose';

export interface UserType extends Document, IUserInput {
    _id: string;
    createAt: Date;
    updateAt: Date;
    collaboratorCode: string;
}

const UserSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: false,
    },
    role: {
        type: String,
        enum: ['user', 'admin', 'collaborator'],
        default: 'user',
    },
    collaboratorCode: {
        type: String,
        require: false
    },
    referralEarnings: {
        type: Number,
        default: 0,
    }
},
    {
        timestamps: true,
        collection: "users"
    }
)

export const User = (models.User as Model<UserType>) || model<UserType>("User", UserSchema)
