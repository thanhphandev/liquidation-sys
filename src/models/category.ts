import mongoose, { Schema } from "mongoose";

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
}, {
    timestamps: true,
})

export const Category = mongoose.models.category || mongoose.model('category', CategorySchema);