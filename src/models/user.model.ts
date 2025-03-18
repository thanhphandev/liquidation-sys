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
<<<<<<< HEAD
    },
    collaboratorCode: {
        type: String,
        require: false
=======
>>>>>>> feature/main-layout
    }
},
    {
        timestamps: true,
    }
)

<<<<<<< HEAD
export const User = (models.Users as Model<UserType>) || model<UserType>("Users", UserSchema)
=======
export const User = (models.users as Model<UserType>) || model<UserType>("users", UserSchema)
>>>>>>> feature/main-layout
