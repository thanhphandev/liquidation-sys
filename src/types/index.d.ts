import {
    CategoryInputSchema,
    ProductInputSchema,
    SignInSchema,
    SignUpSchema,
    BannerInputSchema,
    UserInputSchema,
    CollaboratorInputSchema,
    RoleSchema,
    UserUpdateSchema
} from '@/lib/validator';
import { z } from 'zod';

export type ICategoryInput = z.infer<typeof CategoryInputSchema>;
export type IProductInput = z.infer<typeof ProductInputSchema>;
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

export type IUserInput = z.infer<typeof UserInputSchema>;

export type IUser = IUserInput & {
    _id: string;
};

export type IUserUpdate = z.infer<typeof UserUpdateSchema>;

export type ICollaboratorInput = z.infer<typeof CollaboratorInputSchema>

export type ICollaborator = ICollaboratorInput & {
    _id: string;
};

export type ICollaboratorUpdate = z.infer<typeof CollaboratorUpdateSchema>

export type IRole = z.infer<typeof RoleSchema>;

export interface IFilterOptions {
    price: {
        min: string;
        max: string;
    };
    sortBy: 'newest' | 'oldest' | 'price-asc' | 'price-desc';
}
