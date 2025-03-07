'use server';

import { connectDb } from '@/lib/mongodb';
import { CategoryInputSchema } from '@/lib/validator';
import { Category, CategoryType } from '@/models/category.model';
import { ICategoryInput } from '@/types';
import { ZodError } from 'zod';

export const createCategory = async (category: ICategoryInput) => {
  try {
    const validation = CategoryInputSchema.safeParse(category);
    if (!validation.success) {
      return { success: false, message: "Invalid category data.", errors: validation.error.format() };
    }

    await connectDb();

    const existingCategory = await Category.findOne({ name: category.name }).lean();
    if (existingCategory) {
      return { success: false, message: "Category already exists." };
    }

    const newCategory = await Category.create(category);

    return { success: true, data: JSON.parse(JSON.stringify(newCategory)) as CategoryType };
  } catch (error) {
    console.error(`❌ Failed to create category:`, error);

    if (error instanceof ZodError) {
      return { success: false, message: "Validation error.", errors: error.format() };
    }

    return { success: false, message: "Failed to create category." };
  }
};


export const getAllCategories = async () => {
  try {
    const categories = await Category.find().lean();
    return { success: true, data: JSON.parse(JSON.stringify(categories)) as CategoryType[] }

  } catch (error) {
    console.error(`❌ Failed to get all categories:`, error);
    return { success: false, message: "Failed to get all categories." };
  }
}
