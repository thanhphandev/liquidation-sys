import { IBannerInput } from "@/types"
import { Schema, Model, Document, model, models } from "mongoose"

export interface BannerType extends Document, IBannerInput {
    _id: string
}

const BannerSchema =  new Schema({
    title: {
        type: String,
        required: true,
        min: 3
    },
    description: {
        type: String,
        required: false
    },
    image: {
        type: String,
        required: true,
        url: true
    },
    link: {
        type: String,
        required: true,
        url: true
    },
    buttonText: {
        type: String,
        required: true
    }
}, {
    collection: "banners",
})

export const Banner = (models.Banner as Model<BannerType>) || model<BannerType>("Banner", BannerSchema)