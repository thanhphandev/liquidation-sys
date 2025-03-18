import {
    CategoryInputSchema,
    ProductInputSchema,
    SignInSchema,
    SignUpSchema,
    BannerInputSchema,
    SubcategoryInputSchema,
    OrderInputSchema
} from '@/lib/validator';
import { z } from 'zod';

export type ICategoryInput = z.infer<typeof CategoryInputSchema>;
export type ISubcategoryInput = z.infer<typeof SubcategoryInputSchema>;
export type IProductInput = z.infer<typeof ProductInputSchema>;
export type IOrderInput = z.infer<typeof OrderInputSchema>;
export type IProductDetails = IProductInput & {
    _id: string;
    category: {
        _id: string;
        name: string;
        slug: string;
    };
    createdAt: Date;
    updatedAt: Date;
}
export type ISignIn = z.infer<typeof SignInSchema>;
export type ISignUp = z.infer<typeof SignUpSchema>;
export type IBannerInput = z.infer<typeof BannerInputSchema>;
export interface IFilterOptions {
    price: {
        min: string;
        max: string;
    };
    sortBy: 'newest' | 'oldest' | 'price-asc' | 'price-desc';
}

export type IOrderDetails = IOrderInput & {
    _id: string;
    orderId: string;
    items: ICartProduct[];
    totalPrice: number,
    status: 'pending' | 'completed' | 'cancelled';
    createdAt: Date;
    updatedAt: Date;
}

export type ICartProduct = {
    _id: string;
    name: string;
    slug: string;
    quantity: number;
    price: number;
    image: string;
}

export type Province = {
  code: string
  name: string
}

export type District = {
  code: string
  name: string
  province_code: string
}
