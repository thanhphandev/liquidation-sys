'use server'

import { connectDb } from '@/lib/mongodb';
import { Category } from '@/models/category';
import { CategoryType } from '@/types/category';


export const createCategory = async (category: Omit<CategoryType, "id">) => {
  try {

    await connectDb();

    if (!category.name || typeof category.name !== "string") {
        return { success: false, message: "Category name is required." };
    }

    const existingCategory = await Category.findOne({ name: category.name });
    if (existingCategory) {
        return { success: false, message: "Category already exists." };
    }

    const newCategory = new Category(category);
    await newCategory.save();

    return { success: true, category: newCategory };
  } catch (error) {
    console.error(`❌ Failed to create category: ${error}`);
    return { success: false, message: "Failed to create category." };
  }
};
