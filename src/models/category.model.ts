import { ICategoryInput } from "@/types";
import { Schema, Document, models, Model, model, } from "mongoose";

export interface CategoryType extends Document, ICategoryInput {
    _id: string;
}

const CategorySchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        required: true,
    },
    image_url: {
        type: String,
        required: true,
    },
})

export const Category = (models.categories as Model<CategoryType>) || model<CategoryType>("categories", CategorySchema);