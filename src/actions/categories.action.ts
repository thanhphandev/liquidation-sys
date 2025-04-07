'use server';

import { connectDb } from '@/lib/mongodb';
import { CategoryInputSchema } from '@/lib/validator';
import { Category, CategoryType } from '@/models/category.model';
import { ICategoryInput } from '@/types';
import { revalidatePath } from 'next/cache';
import { ZodError } from 'zod';
import { getSession } from './auth.action';
import { Product } from '@/models/product.model';

export const createCategory = async (category: ICategoryInput) => {
    try {
        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create a category." };
        }

        const validation = CategoryInputSchema.safeParse(category);
        if (!validation.success) {
            return { success: false, message: "Invalid category data.", errors: validation.error.format() };
        }

        await connectDb();

        const existingCategory = await Category.findOne({ name: category.name }).lean();
        if (existingCategory) {
            return { success: false, message: "Danh mục này đã tồn tại rồi!." };
        }

        const newCategory = await Category.create(category);

        return { success: true, message: 'create category successful', data: JSON.parse(JSON.stringify(newCategory)) as CategoryType };
    } catch (error) {
        console.error(`❌ Failed to create category:`, error);

        if (error instanceof ZodError) {
            return { success: false, message: "Validation error.", errors: error.format() };
        }
        revalidatePath('/admin/categories');

        return { success: false, message: "Failed to create category." };
    }
};
export const createSubcategory = async (parentCategoryId: string, category: ICategoryInput) => {
    try {
        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create a category." };
        }

        const validation = CategoryInputSchema.safeParse(category);
        if (!validation.success) {
            return { success: false, message: "Invalid category data.", errors: validation.error.format() };
        }

        await connectDb();

        const existingCategory = await Category.findOne({ name: category.name }).lean();
        if (existingCategory) {
            return { success: false, message: "Category already exists." };
        }

        category.has_parent = true;

        const newCategory = await Category.create(category);

        await Category.findByIdAndUpdate(parentCategoryId, { $push: { subcategories: newCategory._id } })

        return { success: true, message: 'create category successful', data: JSON.parse(JSON.stringify(newCategory)) as CategoryType };
    } catch (error) {
        console.error(`❌ Failed to create category:`, error);

        if (error instanceof ZodError) {
            return { success: false, message: "Validation error.", errors: error.format() };
        }
        revalidatePath('/admin/categories');

        return { success: false, message: "Failed to create category." };
    }
};


export const updateCategory = async (_id: string, updatedData: ICategoryInput) => {
    try {
        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to update a category." };
        }

        const validation = CategoryInputSchema.safeParse(updatedData);
        if (!validation.success) {
            return { success: false, message: "Invalid category data.", errors: validation.error.format() };
        }

        await connectDb();

        // Kiểm tra xem category có tồn tại không
        const existingCategory = await Category.findById(_id);
        if (!existingCategory) {
            return { success: false, message: "Category not found." };
        }

        // Kiểm tra xem tên mới có bị trùng với category khác không
        const duplicateCategory = await Category.findOne({ name: updatedData.name });
        if (duplicateCategory && String(duplicateCategory._id) !== _id) {
            return { success: false, message: "Danh mục này đã tồn tại rồi!." };
        }

        const updatedCategory = await Category.findByIdAndUpdate(_id, updatedData, { new: true });

        return { success: true, data: JSON.parse(JSON.stringify(updatedCategory)) as CategoryType };
    } catch (error) {
        console.error(`❌ Failed to update category:`, error);

        if (error instanceof ZodError) {
            return { success: false, message: "Validation error.", errors: error.format() };
        }

        return { success: false, message: "Failed to update category." };
    }
};


export const deleteCategory = async (_id: string) => {
    try {
        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to delete a category." };
        }

        await connectDb();

        const existingCategory = await Category.findById(_id).populate("subcategories").lean().exec();
        if (!existingCategory) {
            return { success: false, message: "Category not found." };
        }

        const usedByProducts = await Product.findOne({ category: _id }).lean();
        if (usedByProducts) {
            return { success: false, message: "Category is in use by a product and cannot be deleted." };
        }

        if (existingCategory.has_parent) {
            await Category.updateMany(
                { subcategories: existingCategory._id },
                { $pull: { subcategories: existingCategory._id } }
            );
        }

        if (existingCategory.subcategories.length > 0) {
            existingCategory.subcategories.forEach(async (subcategory) => {
                await Category.findByIdAndDelete(subcategory._id);
            });
        }

        await Category.findByIdAndDelete(_id);

        revalidatePath("/admin/categories");

        return { success: true, message: "Category deleted successfully." };
    } catch (error) {
        console.error(`❌ Failed to delete category:`, error);
        return { success: false, message: "Failed to delete category." };
    }
}

export const getAllParentCategories = async () => {
    try {
        await connectDb();
        const categories = await Category.find({ has_parent: false }).populate("subcategories").lean().exec();
        return JSON.parse(JSON.stringify(categories)) as CategoryType[]

    } catch (error) {
        console.error(`❌ Failed to get all categories:`, error);
        return [];
    }
}
export const getAllCategories = async () => {
    try {
        await connectDb();
        const categories = await Category.find().lean().exec();
        return JSON.parse(JSON.stringify(categories)) as CategoryType[]

    } catch (error) {
        console.error(`❌ Failed to get all categories:`, error);
        return [];
    }
}

