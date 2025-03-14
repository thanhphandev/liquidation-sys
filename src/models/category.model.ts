import { ICategoryInput, ISubcategoryInput } from "@/types";
import { Schema, Document, models, Model, model, Types, } from "mongoose";

export interface CategoryType extends ICategoryInput {
    _id: string;
    subcategories: SubcategoryType[]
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
    subcategories: [{ type: Types.ObjectId, ref: 'subcategories' }],
})

export interface SubcategoryType extends ISubcategoryInput {
    _id: string;
}

const SubcategorySchema = new Schema({z
    name: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        required: true,
    },
    categoryId: {
        type: String,
        required: true,
    },
})

export const Subcategory = (models.subcategories as Model<SubcategoryType>) || model<SubcategoryType>("subcategories", SubcategorySchema);
export const Category = (models.categories as Model<CategoryType>) || model<CategoryType>("categories", CategorySchema);