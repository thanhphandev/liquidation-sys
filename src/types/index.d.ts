import {
    CategoryInputSchema,
    ProductInputSchema,
    SignInSchema,
    SignUpSchema,
    BannerInputSchema,
    UserInputSchema,
    CollaboratorInputSchema,
    RoleSchema
} from '@/lib/validator';
import { z } from 'zod';

export type ICategoryInput = z.infer<typeof CategoryInputSchema>;
export type IProductInput = z.infer<typeof ProductInputSchema>;
export type ISignIn = z.infer<typeof SignInSchema>;
export type ISignUp = z.infer<typeof SignUpSchema>;
export type IBannerInput = z.infer<typeof BannerInputSchema>;

export type IUserInput = z.infer<typeof UserInputSchema>;

export type ICollaboratorInput = z.infer<typeof CollaboratorInputSchema>;

export type IRole = z.infer<typeof RoleSchema>;


