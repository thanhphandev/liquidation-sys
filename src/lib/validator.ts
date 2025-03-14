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

export const ProductInputSchema = z.object({
    name: z.string().min(3, { message: 'Tên sản phẩm phải có ít nhất 3 ký tự.' }),
    description: z.string().optional(),
    slug: z.string(),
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
})

export const BannerInputSchema = z.object({
    title: z.string().min(3, { message: 'Tiêu đề phải có ít nhất 3 ký tự.' }),
    description: z.string().optional(),
    image: z.string().url({ message: 'Địa chỉ hình ảnh không hợp lệ.' }),
    link: z.string({ message: 'Địa chỉ liên kết không hợp lệ.' }),
    buttonText: z.string({ message: 'Vui lòng nhập nội dung cho nút.' }),
})

export const CollaboratorInputSchema = z.object({
    name: z.string().nonempty({ message: 'Tên cộng tác viên không được để trống' }),
    uidCode: z.string().nonempty({ message: 'Mã cộng tác viên không được để trống'}),
    visitCount: z.number().gte(0).default(0),
    orderCount: z.number().gte(0).default(0),
    commissionRate: z.number({ message: 'Phần trăm hoa hồng phải là một số'}).gte(0, {message: 'Phần trăm hoa hồng phải là một số từ 0 trở lên' }).default(0)
})

