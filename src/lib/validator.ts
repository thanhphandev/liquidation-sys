import { RollerCoaster } from 'lucide-react';
import { z } from 'zod';

export const Email = z.string({ required_error: 'Yêu cầu nhập email' }).email();

export const PhoneSchema = z
    .string({ required_error: "Yêu cầu nhập số điện thoại." })
    .regex(/^(\+84|0)(3|5|7|8|9)([0-9]{8})$/, {
        message: "Số điện thoại không hợp lệ.",
    });

export const CategoryInputSchema = z.object({
    name: z.string().min(3, { message: 'Tên danh mục phải có ít nhất 3 ký tự.' }),
    description: z.string().optional(),
    slug: z.string({ required_error: 'Slug không được để trống.' }),
    image_url: z.string().url({ message: 'Địa chỉ hình ảnh không hợp lệ.' }),
})

export const ProductInputSchema = z.object({
    name: z.string().min(3, { message: 'Tên sản phẩm phải có ít nhất 3 ký tự.' }),
    description: z.string().optional(),
    slug: z.string({ required_error: 'Slug không được để trống.' }),
    price: z.number().int().positive({ message: 'Giá sản phẩm phải là số dương.' }),
    quantity: z.number().int().positive({ message: 'Số lượng sản phẩm phải là số dương.' }),
    media: z.string().array(),
    category: z.string({ required_error: 'Danh mục không được để trống.' }),
    priority: z.boolean(),
    dimensions: z.string(),
    defects: z.string().array(),
    notes: z.string().optional(),
})

export const SignInSchema = z.object({
    email: Email,
    password: z.string().min(6, { message: 'Mật khẩu phải có ít nhất 6 ký tự.' }),
})

export const SignUpSchema = z.object({
    email: Email,
    password: z.string().min(6, { message: 'Mật khẩu phải có ít nhất 6 ký tự.' }),
    phone: PhoneSchema,
    name: z.string().min(3, { message: 'Tên phải có ít nhất 3 ký tự.' }),
    role: z.enum(['user', 'admin']),
})