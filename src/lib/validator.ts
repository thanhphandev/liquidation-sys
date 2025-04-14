import { getAvailableReferralCodes } from '@/actions/collaborator.action';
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
    slug: z.string().optional(),
    image_url: z.string().url({ message: 'Địa chỉ hình ảnh không hợp lệ.' }).or(z.literal("")).optional(),
    has_parent: z.boolean().default(false)
})

export const ProductInputSchema = z.object({
    name: z.string().min(3, { message: 'Tên sản phẩm phải có ít nhất 3 ký tự.' }),
    description: z.string().optional(),
    slug: z.string(),
    price: z.number({ message: 'Giá sản phẩm phải là một số.' }).min(0, { message: 'Giá sản phẩm không được âm.' }),
    quantity: z.number().int().positive({ message: 'Số lượng sản phẩm phải là số dương.' }),
    media: z.string().array().min(1, { message: 'Vui lòng tải lên ít nhất 1 hình ảnh.' }),
    category: z.string().array().min(1, { message: 'Vui lòng chọn ít nhất 1 danh mục.' }),
    subcategory: z.string({ required_error: 'Danh mục không được để trống.' }).nullish(),
    priority: z.boolean(),
    dimensions: z.string(),
    original_price: z.number({ message: 'Giá sản phẩm phải là một số.' })
        .min(0, { message: 'Giá sản phẩm không được âm.' })
        .optional(),
    color: z.string().optional(),
    origin: z.string().optional(),
    material: z.string().optional(),
    defects: z.string().array(),
    notes: z.string().optional(),
})

export const SignInSchema = z.object({
    email: Email,
    password: z.string().min(6, { message: 'Mật khẩu phải có ít nhất 6 ký tự.' }),
})

export const ForgotPasswordSchema = z.object({
    email: Email,
})

export const SignUpSchema = z.object({
    email: Email,
    password: z.string().min(6, { message: 'Mật khẩu phải có ít nhất 6 ký tự.' }),
    phone: PhoneSchema,
    name: z.string().min(3, { message: 'Tên phải có ít nhất 3 ký tự.' }),
    otp: z.string().length(6, { message: "Mã OTP phải có 6 chữ số." }),
    confirmPassword: z.string(),
}).refine(({ password, confirmPassword }) => password === confirmPassword, {
    message: "Nhập lại mật khẩu chưa chính xác",
    path: ["confirmPassword"]
});

export const BannerInputSchema = z.object({
    title: z.string().min(3, { message: 'Tiêu đề phải có ít nhất 3 ký tự.' }),
    description: z.string().optional(),
    image: z.string().url({ message: 'Địa chỉ hình ảnh không hợp lệ.' }),
    link: z.string({ message: 'Địa chỉ liên kết không hợp lệ.' }),
    buttonText: z.string({ message: 'Vui lòng nhập nội dung cho nút.' }),
})

export const RoleSchema = z.enum(['staff', 'admin', 'collaborator']);

export const UserInputSchema = z.object({
    email: Email,
    password: z.string().min(6, { message: 'Mật khẩu phải có ít nhất 6 ký tự.' }),
    phone: PhoneSchema,
    name: z.string().min(3, { message: 'Tên phải có ít nhất 3 ký tự.' }),
    role: RoleSchema,
});

export const UserUpdateSchema = UserInputSchema.omit({ password: true });

export const ReferralCodeSchema = z.string().min(8, { message: 'Mã cộng tác viên phải có ít nhất 8 kí tự' })
    .max(16, { message: 'Mã cộng tác viên tối đa 16 kí tự' })

export const CollaboratorInputSchema = UserInputSchema.extend({
    referralCode: ReferralCodeSchema,
    commissionRate: z.number()
        .min(0, { message: 'Tỷ lệ hoa hồng phải lớn hơn hoặc bằng 0' })
        .max(100, { message: 'Tỷ lệ hoa hồng không thể lớn hơn 100' })
}).omit({ role: true });

export const CollaboratorUpdateSchema = UserUpdateSchema.extend({
    referralCode: ReferralCodeSchema,
    commissionRate: z.number()
        .min(0, { message: 'Tỷ lệ hoa hồng phải lớn hơn hoặc bằng 0' })
        .max(100, { message: 'Tỷ lệ hoa hồng không thể lớn hơn 100' }),
}).omit({ role: true });

export const OrderInputSchema = z.object({
    name: z.string().min(3, { message: "Tên phải có ít nhất 3 ký tự." }),
    email: z.string().email().optional().or(z.literal("")),
    phone: PhoneSchema,
    province: z.string().min(1, { message: "Vui lòng chọn Tỉnh/Thành phố." }),
    district: z.string().min(1, { message: "Vui lòng chọn Quận/Huyện." }),
    address: z.string().min(5, { message: "Vui lòng nhập chi tiết địa chỉ" }),
    note: z.string().optional(),
    referralCode: z.string()
        .optional()
        .refine(async (code) => {
            if (!code) return true;
            const validCodes = await getAvailableReferralCodes();
            return validCodes.includes(code);
        }, { message: "Mã giới thiệu không hợp lệ." }),
});

export const SettingInputSchema = z.object({
    siteName: z.string().min(3, { message: 'Tên site phải có ít nhất 3 kí tự' }),
    siteLogo: z.string().url({ message: 'Địa chỉ hình ảnh không hợp lệ.' }).optional().or(z.literal("")),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    contactPhone: PhoneSchema,
    contactEmail: Email.optional().or(z.literal("")),
    maintenanceMode: z.boolean(),
    minPaymentAmount: z.number(),
    banners: z.string().array().optional(),
    facebookLink: z.string().url({ message: 'Địa chỉ liên kết không hợp lệ.' }).optional().or(z.literal("")),
    zaloLink: z.string().url({ message: 'Địa chỉ liên kết không hợp lệ.' }).optional().or(z.literal("")),
})

export const BlacklistSchema = z.object({
    ipAddress: z.string()
        .min(1, { message: "Vui lòng nhập địa chỉ IP" })
        .refine(value => {
            const ipRegex = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
            return ipRegex.test(value);
        }, { message: "Địa chỉ IP không hợp lệ" }),
    fingerprint: z.string().optional(),
});

// Bank Info Schema
export const BankInfoSchema = z.object({
    accountNumber: z.string().min(5, "Yêu cầu nhập số tài khoản"),
    bankName: z.string().min(2, "Yêu cầu nhập tên ngân hàng"),
    accountHolder: z.string().min(2, "Yêu cầu nhập tên chủ tài khoản"),
});

export const LiquidationProductInputSchema = z.object({
    name: z.string().min(3, { message: 'Tên sản phẩm phải có ít nhất 3 ký tự.' }).optional(),
    description: z.string().optional(),
    price: z.number().optional(),
    quantity: z.number().int().positive({ message: 'Số lượng sản phẩm phải là số dương.' }).optional(),
    media: z.string().array().min(2, { message: 'Vui lòng tải lên ít nhất 2 hình ảnh.' }),
    dimensions: z.string().optional(),
    color: z.string().optional(),
    origin: z.string().optional(),
    material: z.string().optional(),
    defects: z.string().array(),
});

export const LiquidationInputSchema = z.object({
    name: z.string().min(3, { message: "Tên phải có ít nhất 3 ký tự." }),
    email: z.string().email().optional().or(z.literal("")),
    phone: PhoneSchema,
    province: z.string().min(1, { message: "Vui lòng chọn Tỉnh/Thành phố." }),
    district: z.string().min(1, { message: "Vui lòng chọn Quận/Huyện." }),
    address: z.string().min(5, { message: "Vui lòng nhập chi tiết địa chỉ" }),
    note: z.string().optional(),
    product: LiquidationProductInputSchema.optional()
});

