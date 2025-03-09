import { ISignUp } from '@/types';
import { Document, Schema, model, Model, models} from 'mongoose';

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
    }, role: {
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

interface SessionType extends Document {
    sessionId: string;
    userId: string;
    expiresAt: Date;
    csrfToken: string;
}

const sessionSchema = new Schema({
    sessionId: { type: String, required: true },
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'users',
        required: true,
    },
    expiresAt: { type: Date, required: true },
    csrfToken: { type: String, required: true },
})

export const Session = (models.sessions as Model<SessionType>) || model('sessions', sessionSchema)