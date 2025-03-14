import { ISignUp } from '@/types';
import { Document, Schema, model, Model, models } from 'mongoose';

export interface UserType extends Document, ISignUp {
    _id: string;
    role: string;
    createAt: Date;
    updateAt: Date;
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
        required: true,
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    }
},
    {
        timestamps: true,
    }
)

export const User = (models.users as Model<UserType>) || model<UserType>("users", UserSchema)
