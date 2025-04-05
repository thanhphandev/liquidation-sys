import {
    CategoryInputSchema,
    ProductInputSchema,
    SignInSchema,
    SignUpSchema,
    BannerInputSchema,
    UserInputSchema,
    CollaboratorInputSchema,
    CollaboratorUpdateSchema,
    RoleSchema,
    UserUpdateSchema,
    OrderInputSchema,
    SettingInputSchema,
    BlacklistSchema,
    ForgotPasswordSchema,
    LiquidationInputSchema
} from '@/lib/validator';
import { z } from 'zod';

export type IDate = {
    createdAt: Date;
    updatedAt: Date;
}

export type ICategoryInput = z.infer<typeof CategoryInputSchema>;
export type IProductInput = z.infer<typeof ProductInputSchema>;
export type IOrderInput = z.infer<typeof OrderInputSchema>;
export type IProductDetails = Omit<IProductInput, "category"> & {
    _id: string;
    category: {
        _id: string;
        name: string;
        slug: string;
    }[];
    subcategory: {
        _id: string;
        name: string;
        slug: string;
    };
} & IDate

export type ISignIn = z.infer<typeof SignInSchema>;
export type ISignUp = z.infer<typeof SignUpSchema>;
export type IForgotPassworForm = z.infer<typeof ForgotPasswordSchema>;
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

export interface IBankInfoInput {
    accountNumber: string;
    bankName: string;
    accountHolder: string;
}
export interface IWithdrawalRequestInput {
    amount: number;
}

export interface BankInfoType {
    accountNumber: string;
    bankName: string;
    accountHolder: string;
}

export interface WithdrawalRequestType {
    _id: string;
    amount: number;
    status: 'pending' | 'completed' | 'rejected';
    bankInfo: BankInfoType;
    note?: string;
    processedBy?: string;
    processedAt?: Date;
    createdAt: Date;
}

export interface IWithdrawalRequestType {
    _id: string;
    amount: number;
    status: 'pending' | 'completed' | 'rejected';
    bankInfo: BankInfoType;
    note?: string;
    processedAt?: Date;
    processedBy?: string;
    createdAt: Date;
}

export interface IWithdrawalRequestDetails extends IWithdrawalRequestType {
    userId: string;
}

export interface CommissionHistoryType {
    orderId: string;
    orderTotal: number;
    status: 'completed' | 'cancelled';
    commissionAmount: number;
    commissionRate: number;
    customerName: string;
    note?: string;
    createdAt: Date;
}

export type ICollaboratorDetails = {
    _id: string;
    userId: {
        _id: string;
        email: string;
        name: string;
        phone: string;
    };
    referralCode: string;
    commissionRate: number;
    balance: number;
    totalReferrals: number;
    commissionHistory: CommissionHistoryType[];
    withdrawalHistory: WithdrawalRequestType[];
    bankInfo: BankInfoType;
    createdAt: Date;
}

export type ICollaboratorUpdate = z.infer<typeof CollaboratorUpdateSchema>

export type IRole = z.infer<typeof RoleSchema>;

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
    totalPrice: number;
    status: 'pending' | 'completed' | 'cancelled';
    ipAddress: string;
    fingerprint;
} & IDate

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

export type JwtPayload = {
    userId: string,
    email: string,
    role: IRole,
    iat: number,
    exp: number
}

export type ISetting = z.infer<typeof SettingInputSchema>;

export type IBlacklistInput = z.infer<typeof BlacklistSchema>;

export type UserAuth = {
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
    image?: string | null | undefined;
    phone?: string | null;
}

export type IUserWithRole = UserAuth & {
    role?: string | null;
    banned?: boolean | null;
    banReason?: string | null;
    banExpires?: Date | null;
}

export type SessionPayload = {
    session: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        expiresAt: Date;
        token: string;
        ipAddress?: string | null | undefined | undefined;
        userAgent?: string | null | undefined | undefined;
    },
    user: IUserWithRole
}


export type ILiquidationInfo = z.infer<typeof LiquidationInputSchema>
export type ILiquidationDetail = ILiquidationInfo & {
    _id: string;
    liquidationId: string,
    status: 'pending' | 'completed' | 'cancelled';
    ipAddress: string;
    fingerprint: string;
} & IDate;



type SessionDataCookie = {
    session: {
        session: {
            id: string,
            expiresAt: string,
            token: string,
            createdAt: string,
            updatedAt: string,
            ipAddress: string,
            userAgent: string,
            userId: string
        },
        user: {
            id: string
            name: string,
            email: string,
            emailVerified: boolean,
            createdAt: string,
            updatedAt: string,
            role: string,
            phone: string
        }
    },
    expiresAt: number,
    signature: string
}
