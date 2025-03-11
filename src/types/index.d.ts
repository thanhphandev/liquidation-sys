import {
    CategoryInputSchema,
    ProductInputSchema,
    SignInSchema,
    SignUpSchema,
    BannerInputSchema
} from '@/lib/validator';
import { z } from 'zod';

export type ICategoryInput = z.infer<typeof CategoryInputSchema>;
export type IProductInput = z.infer<typeof ProductInputSchema>;
export type ISignIn = z.infer<typeof SignInSchema>;
export type ISignUp = z.infer<typeof SignUpSchema>;
export type IBannerInput = z.infer<typeof BannerInputSchema>;