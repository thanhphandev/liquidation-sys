'use server'

import { connectDb } from '@/lib/mongodb';
import { ProductInputSchema } from '@/lib/validator';
import { Product, ProductType } from '@/models/product.model';
import type { ICartProduct, IOrderInput, IProductDetails, IProductInput } from '@/types';
import { revalidatePath } from 'next/cache';
import mongoose from 'mongoose';
import { getSession } from './auth.action';
import { Category } from '@/models/category.model';
import { nanoid } from 'nanoid';
import { createOrder } from './order.action';
import { Order } from '@/models/order.model';

export const createProduct = async (product: IProductInput) => {
    try {
        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create a category." };
        }

        const validation = ProductInputSchema.safeParse(product);
        if (!validation.success) {
            return { success: false, message: "Invalid product data.", errors: validation.error.format() };
        }

        await connectDb();

        let slug = product.slug;

        let existingProduct = await Product.findOne({ slug });
        while (existingProduct) {
            const suffix = nanoid(4);
            slug = `${product.slug}-${suffix.toLowerCase()}`;
            existingProduct = await Product.findOne({ slug });
        }

        const newProduct = await Product.create({ ...product, slug });
        revalidatePath('/admin/products/list');
        return { success: true, message: 'Product created successfully', data: JSON.parse(JSON.stringify(newProduct)) as ProductType };

    } catch (error) {
        console.log(`❌ Failed to create product: `, error);
        return { success: false, message: "Failed to create product." };
    }
};



export const updateProduct = async (_id: string, product: IProductInput) => {
    try {

        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create a category." };
        }

        const validation = ProductInputSchema.safeParse(product);
        if (!validation.success) {
            return { success: false, message: "Invalid product data.", errors: validation.error.format() };
        }

        await connectDb();

        const existingProduct = await Product.findOne({ slug: product.slug });

        if (existingProduct && existingProduct._id.toString() !== _id) {
            return { success: false, message: "Slug bị trùng lập! thử một slug khác để tối ưu SEO" };
        }

        const updatedProduct = await Product.findByIdAndUpdate(_id, product, { new: true });
        if (!updatedProduct) {
            return { success: false, message: "Product not found." };
        }

        revalidatePath('/admin/products/list');
        return { success: true, message: 'Product updated successfully', data: JSON.parse(JSON.stringify(updatedProduct)) as ProductType };
    } catch (error) {
        console.log(`❌ Failed to update product: `, error);
        return { success: false, message: "Failed to update product." };
    }
};

export const deleteProduct = async (productId: string) => {
    try {

        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create a category." };
        }

        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return { success: false, message: "Invalid product ID." };
        }

        await connectDb();

        const deletedProduct = await Product.findByIdAndDelete(productId);
        if (!deletedProduct) {
            return { success: false, message: "Product not found." };
        }

        revalidatePath('/admin/products/list');
        return { success: true, message: 'Product deleted successfully' };
    } catch (error) {
        console.log(`Failed to delete product: `, error);
        return { success: false, message: "Failed to delete product." };
    }
};

export const getProductsByCategory = async (slug: string, page: number = 1, limit: number = 20) => {
    try {
        await connectDb();

        const category = await Category.findOne({ slug }).lean();
        const categoryName = category?.name || "Danh mục không tồn tại";
        if (!category) return { products: [], total: 0, category: categoryName };

        const [products, total] = await Promise.all([
            Product.find({ category: category._id, quantity: { $gt: 0 } })
                .populate("category")
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit)
                .lean(),
            Product.countDocuments({ category: category._id, quantity: { $gt: 0 } }),
        ]);

        const response = { products: (JSON.parse(JSON.stringify(products))) as IProductDetails[], total, category: categoryName };

        return response;
    } catch (error) {
        console.error(error);
        return { products: [], total: 0, category: "Danh mục không tồn tại" };
    }
};

export interface ProductResponse {
    products: IProductDetails[];
    total: number;
    category: string;
    subcategory: string | null;
}

export const getProductsByCategoryAndSubcategory = async (
    categorySlug: string,
    subcategorySlug: string = "",
    page: number = 1,
    limit: number = 30
): Promise<ProductResponse> => {
    try {
        await connectDb();

        const category = await Category.findOne({ slug: categorySlug, has_parent: false }).lean();
        if (!category) {
            return {
                products: [],
                total: 0,
                category: "Danh mục không tồn tại",
                subcategory: null
            };
        }

        const filter: { category: string; quantity: { $gt: number }; subcategory?: string } = {
            category: category._id,
            quantity: { $gt: 0 }
        };

        let subcategoryName: string | null = null;

        if (subcategorySlug) {
            const subcategory = await Category.findOne({ slug: subcategorySlug, has_parent: true }).lean();
            if (subcategory) {
                filter.subcategory = subcategory._id;
                subcategoryName = subcategory.name;
            }
        }

        const [products, total] = await Promise.all([
            Product.find(filter)
                .populate("category")
                .populate("subcategory")
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit)
                .lean(),
            Product.countDocuments(filter),
        ]);

        return {
            products: JSON.parse(JSON.stringify(products)) as IProductDetails[],
            total,
            category: category.name,
            subcategory: subcategoryName
        };

    } catch (error) {
        console.error("❌ Lỗi khi lấy sản phẩm:", error);
        return {
            products: [],
            total: 0,
            category: "Danh mục không tồn tại",
            subcategory: null
        };
    }
};

export const getRelatedProducts = async ({
    categorySlugs,
    excludeProductId,
    limit = 4,
}: {
    categorySlugs: string[]
    excludeProductId?: string
    limit?: number
}) => {
    try {
        await connectDb()

        const filteredSlugs = categorySlugs.filter(slug => slug !== 'tong-hop')
        if (filteredSlugs.length === 0) return []
        const query = {
            category: { $in: filteredSlugs },
            quantity: { $gt: 0 },
            _id: { $ne: excludeProductId }, // loại trừ sản phẩm hiện tại
        }

        const products = await Product.find(query)
            .sort({ createdAt: -1 })
            .limit(limit)
            .lean()
            .populate("category")

        return JSON.parse(JSON.stringify(products)) as IProductDetails[]
    } catch (error) {
        console.error('getRelatedProducts error:', error)
        return []
    }

}


export const getProductsBySubcategory = async (slug: string, page: number = 1, limit: number = 20) => {
    try {
        await connectDb();

        const subcategory = await Category.findOne({ slug }).lean();
        const subcategoryName = subcategory?.name || "Danh mục không tồn tại";
        if (!subcategory) return { products: [], total: 0, subcategory: subcategoryName, category: "" };

        const category = await Category.findOne({ subcategories: subcategory._id }).lean();
        const categoryName = category?.name || "Danh mục không tồn tại";
        if (!category) return { products: [], total: 0, subcategory: subcategoryName, category: categoryName };

        const [products, total] = await Promise.all([
            Product.find({ subcategory: subcategory._id, quantity: { $gt: 0 } })
                .populate("category")
                .populate("subcategory")
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit)
                .lean(),
            Product.countDocuments({ subcategory: subcategory._id, quantity: { $gt: 0 } }),
        ]);

        const response = { products: (JSON.parse(JSON.stringify(products))) as IProductDetails[], total, subcategory: subcategoryName, category: categoryName };
        return response
    } catch (error) {
        console.error(error);
        return { products: [], total: 0, subcategory: "Danh mục không tồn tại", category: "" };
    }
};


export const getProductBySlug = async (slug: string) => {
    try {
        await connectDb();

        const product = await Product.findOne({ slug, quantity: { $gt: 0 } })
            .populate('category')
            .lean()
            .exec();

        return product ? (JSON.parse(JSON.stringify(product)) as IProductDetails) : null;

    } catch (error) {
        console.error("Failed to get product by slug:", error);
        return null;
    }
};

type ProductFilter = Partial<{
    quantity: { $gt: number };
}>;

export const getAllProducts = async (
    limit?: number,
    includeOutOfStock: boolean = false
) => {
    try {
        await connectDb();

        const filter: ProductFilter = {};

        if (!includeOutOfStock) {
            filter.quantity = { $gt: 0 };
        }

        let query = Product.find(filter)
            .populate('category')
            .populate('subcategory')
            .sort({ createdAt: -1 });

        if (limit && limit > 0) {
            query = query.limit(limit);
        }

        const products = await query.exec();

        return JSON.parse(JSON.stringify(products)) as IProductDetails[];
    } catch (error) {
        console.error("❌ Error fetching products:", error);
        return [];
    }
};

export const getPriorityProducts = async () => {
    try {
        await connectDb();

        const products = await Product.find({ priority: true, quantity: { $gt: 0 } })
            .populate('category')
            .sort({ createdAt: -1 })
            .lean()
            .exec();

        return JSON.parse(JSON.stringify(products)) as IProductDetails[];

    } catch (error) {
        console.error("Error fetching products:", error);
        return [];
    }
};

export const getProductById = async (productId: string) => {
    try {
        await connectDb();

        const product = await Product.findById(productId)
            .lean()
            .exec();

        return JSON.parse(JSON.stringify(product)) as ProductType;

    } catch (error) {
        console.log(error);
        return null;
    }
}

export const updateProductQuantity = async (productId: string, quantity: number) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return { success: false, message: "Invalid product ID." };
        }

        await connectDb();

        const product = await Product.findByIdAndUpdate(
            productId,
            { quantity },
            { new: true }
        ).lean();

        if (!product) {
            return { success: false, message: "Product not found." };
        }

        return { success: true, data: JSON.parse(JSON.stringify(product)) as ProductType };
    } catch (error) {
        console.error(error);
        return { success: false, message: "Failed to update product quantity." };
    }
};

export const searchProducts = async ({
    query,
    limit,
  }: { query: string; limit?: number }) => {
    if (!query) return [];
  
    try {
      await connectDb();
  
      const filter = {
        $text: { $search: query },
        quantity: { $gt: 0 },
      };
  
      let queryBuilder = Product.find(filter, {
        score: { $meta: 'textScore' },
      })
        .populate('category')
        .sort({ score: { $meta: 'textScore' } })
        .lean();
  
      if (limit) {
        queryBuilder = queryBuilder.limit(limit);
      }
  
      const products = await queryBuilder;
      console.log('searchProducts products:', products);
      return JSON.parse(JSON.stringify(products)) as IProductDetails[];
    } catch (error) {
      console.error('searchProducts error:', error);
      return [];
    }
  };
  

export const changeQuantityProduct = async (
    productId: string,
    quantity: number,
    transactionType: 'purchase' | 'sale',
    note?: string,
    salePrice?: number
) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return { success: false, message: 'Invalid product ID.' };
        }

        if (quantity <= 0) {
            return { success: false, message: 'Quantity must be greater than 0.' };
        }

        await connectDb();

        const product = await Product.findById(productId).lean();
        if (!product) {
            return { success: false, message: 'Product not found.' };
        }

        const currentQuantity = product.quantity ?? 0;
        let newQuantity = currentQuantity;

        if (transactionType === 'purchase') {
            newQuantity += quantity;
        } else {
            if (quantity > currentQuantity) {
                return { success: false, message: 'Insufficient inventory for sale.' };
            }

            const orderData: IOrderInput = {
                name: 'Khách Offline',
                phone: '-',
                province: 'OFFLINE',
                district: 'OFFLINE',
                address: 'OFFLINE',
                note: note || '',
            };

            const productCart: ICartProduct[] = [
                {
                    _id: product._id,
                    name: product.name,
                    slug: product.slug,
                    quantity,
                    price: salePrice ?? product.price,
                    image: product.media?.[0] ?? '',
                },
            ];

            const totalPrice = productCart.reduce((sum, p) => sum + p.price * p.quantity, 0);

            const result = await createOrder(orderData, productCart, totalPrice, 'ADMIN');
            if (!result.success) {
                return { success: false, message: `${result.message}` || 'Failed to create order.' };
            }
            if (result.data) {
                await Order.findByIdAndUpdate(result.data._id, { status: 'completed' });
            }
            newQuantity -= quantity;
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            productId,
            { quantity: newQuantity },
            { new: true }
        ).lean();

        revalidatePath('/admin/products/list');

        return {
            success: true,
            data: JSON.parse(JSON.stringify(updatedProduct)) as ProductType,
        };
    } catch (error) {
        console.error(error);
        return { success: false, message: 'Failed to update product quantity.' };
    }
};
