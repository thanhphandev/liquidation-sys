import { Model, Schema, model, models, Document } from 'mongoose';
import { IProductInput } from '@/types';

export interface ProductType extends Document, IProductInput {
    _id: string;
    createdAt: Date;
    updatedAt: Date;
}

const ProductSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    slug: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
    },
    media: {
        type: [String],
    },
    priority: {
        type: Boolean,
        default: false,
    },
    dimensions: {
        type: String,
    },
    defects: {
        type: [String],
    },
    notes: {
        type: String,
    },
    category: {
        type: Schema.Types.ObjectId,
        ref: 'Categories',
        required: true,
    },
    subcategory: {
        type: Schema.Types.ObjectId,
        ref: 'Categories',
        required: false,
        set: (v: string) => v === '' ? null : v
    },
},
    {
        timestamps: true,
    }
)

ProductSchema.index({ name: "text", description: "text", slug: "text" });

export const Product = (models.Products as Model<ProductType>) || model<ProductType>("Products", ProductSchema)
