import mongoose from 'mongoose';

const { Schema, model, models } = mongoose;

// ─── Category ─────────────────────────────────────────────────
const CategorySchema = new Schema({
    name: String,
    slug: String,
    has_parent: Boolean,
    subcategories: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
}, { timestamps: true });

export const Category = models.Category || model('Category', CategorySchema);

// ─── Product ──────────────────────────────────────────────────
const ProductSchema = new Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    original_price: { type: Number },
    quantity: { type: Number, required: true },
    media: [String],
    category: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
    subcategory: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
    priority: { type: Boolean, default: false },
    defects: { type: String, default: '' },
}, { timestamps: true });

export const Product = models.Product || model('Product', ProductSchema);
