import { IUserInput } from '@/types';
import { Document, Schema, model, Model, models } from 'mongoose';
import { Collaborator } from './collaborator.model';

export interface UserType extends Document, IUserInput {
    _id: string;
    isBanned: boolean;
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
        required: false,
    },
    role: {
        type: String,
        enum: ['staff', 'admin', 'collaborator'],
        default: 'staff',
    },
    isBanned: {
        type: Boolean,
        default: false,
    }
},
    {
        timestamps: true,
        collection: "users"
    }
)

UserSchema.pre('deleteOne', { document: false, query: true }, async function(next) {
    const doc = await this.model.findOne(this.getFilter());
    await Collaborator.findOneAndDelete({ userId: doc._id })
    next()
})

export const User = (models.User as Model<UserType>) || model<UserType>("User", UserSchema)
