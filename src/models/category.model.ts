import { ICategoryInput } from "@/types";
import { Schema, models, Model, model, Types, } from "mongoose";

export interface CategoryType extends ICategoryInput {
    _id: string;
    subcategories: CategoryType[]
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
        required: false,
    },
    has_parent: {
        type: Boolean,
        require: true,
        default: false,
    },
    subcategories: [{ type: Types.ObjectId, ref: 'Category' }],
},{
    collection: "categories"
}
)

export const Category = (models.Category as Model<CategoryType>) || model<CategoryType>("Category", CategorySchema);
