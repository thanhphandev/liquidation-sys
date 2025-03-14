import { ICollaboratorInput } from "@/types"
import { Schema, Model, Document, model, models } from "mongoose"

export interface CollaboratorType extends Document, ICollaboratorInput {
    _id: string
}

const CollaboratorSchema = new Schema({
    name: {
        type: String,
        require: true,
    },
    uidCode: {
        type: String,
        require: false,
    },
    visitCount: {
        type: Number,
        require: true,
        default: 0,
    },
    orderCount: {
        type: Number,
        require: true,
        default: 0,
    },
    commissionRate: {
        type: Number,
        require: true,
        default: 0,
    }
})

export const Collaborator = (models.collaborators as Model<CollaboratorType>) || model<CollaboratorType>("collaborators", CollaboratorSchema)

