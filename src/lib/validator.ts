import { z } from 'zod';

export const Email = z.string().email({
    message: 'Email không hợp lệ.'
});

export const PhoneSchema = z
    .string({ required_error: "Yêu cầu nhập số điện thoại." })
    .regex(/^(\+84|0)(3|5|7|8|9)([0-9]{8})$/, {
        message: "Số điện thoại không hợp lệ.",
    });

export const CategoryInputSchema = z.object({
    name: z.string().min(3, { message: 'Tên danh mục phải có ít nhất 3 ký tự.' }),
    description: z.string().optional(),
    slug: z.string(),
    image_url: z.string().url({ message: 'Địa chỉ hình ảnh không hợp lệ.' }),
})

export const SubcategoryInputSchema = z.object({
    name: z.string().min(3, { message: 'Tên danh mục phụ phải có ít nhất 3 ký tự.' }),
    slug: z.string(),
    categoryId: z.string(),
})

export const ProductInputSchema = z.object({
    name: z.string().min(3, { message: 'Tên sản phẩm phải có ít nhất 3 ký tự.' }),
    description: z.string().optional(),
    slug: z.string(),
    price: z.number(),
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
})

export const BannerInputSchema = z.object({
    title: z.string().min(3, { message: 'Tiêu đề phải có ít nhất 3 ký tự.' }),
    description: z.string().optional(),
    image: z.string().url({ message: 'Địa chỉ hình ảnh không hợp lệ.' }),
    link: z.string({ message: 'Địa chỉ liên kết không hợp lệ.' }),
    buttonText: z.string({ message: 'Vui lòng nhập nội dung cho nút.' }),
})

export const OrderInputSchema = z.object({
    name: z.string().min(3, { message: 'Tên phải có ít nhất 3 ký tự.' }),
    email: Email.optional().or(z.literal("")),
    phone: PhoneSchema,
    province: z.string().min(1, { message: 'Vui lòng chọn Tỉnh/Thành phố.' }),
    district: z.string().min(1, { message: 'Vui lòng chọn Quận/Huyện.' }),
    address: z.string().optional(),
    note: z.string().optional(),
    referralCode: z.string().optional(),
});
