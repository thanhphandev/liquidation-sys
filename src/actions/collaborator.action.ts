'use server'

import { connectDb } from "@/lib/mongodb";
import { CollaboratorInputSchema, CollaboratorUpdateSchema } from "@/lib/validator";
import { User } from "@/models/user.model";
import type {
    ICollaboratorDetails,
    ICollaboratorInput,
    ICollaboratorUpdate,
    IOrderDetails,
    CommissionHistoryType
} from "@/types";
import { checkBreachedPassword, getSession } from "./auth.action";
import { ZodError } from "zod";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import { Collaborator } from "@/models/collaborator.model";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";


export const createCollaborator = async (collaborator: ICollaboratorInput) => {
    try {
        await connectDb();

        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create a collaborator." };
        }

        const isSuccess = await canDoCollaboratorAction("create");

        if (!isSuccess) {
            return { success: false, message: "not have permission" };
        }

        const validation = CollaboratorInputSchema.safeParse(collaborator);
        if (!validation.success) {
            return { success: false, message: "Invalid collaborator data.", errors: validation.error.format() };
        }

        const [existingUser, existingReferral] = await Promise.all([
            User.findOne({ email: collaborator.email }).lean(),
            Collaborator.findOne({ referralCode: collaborator.referralCode }).lean()
        ]);

        if (existingUser) {
            return { success: false, message: "Email đã tồn tại, vui lòng chọn email khác." };
        }
        if (existingReferral) {
            return { success: false, message: "Mã cộng tác viên đã tồn tại, vui lòng chọn mã khác." };
        }

        const passwordStatus = await checkBreachedPassword(collaborator.password);
        if (passwordStatus === "pwned") {
            return { success: false, message: "Mật khẩu đã bị rò rỉ, vui lòng chọn mật khẩu khác." };
        }

        // const hashedPassword = await hashPassword(collaborator.password);
        // const newUser = await User.create({
        //     email: collaborator.email,
        //     phone: collaborator.phone,
        //     name: collaborator.name,
        //     role: "collaborator",
        //     password: hashedPassword,
        // });

        const userData = {
            name: collaborator.name,
            email: collaborator.email,
            password: collaborator.password,
            role: "collaborator",
            data: {
                phone: collaborator.phone
            }
        }

        const { user } = await auth.api.createUser({
            headers: await headers(),
            body: userData
        })

        await Collaborator.create({
            userId: user.id,
            referralCode: collaborator.referralCode,
            comissionRate: collaborator.comissionRate,
            commissionHistory: []
        });

        return { success: true, message: 'Tạo cộng tác viên thành công', data: null };
    } catch (error) {
        console.error(`❌ Failed to create collaborator:`, error);
        if (error instanceof ZodError) {
            return { success: false, message: "Validation error.", errors: error.format() };
        }
        revalidatePath('/admin/collaborators');
        return { success: false, message: "Failed to create collaborator." };
    }
};

export const updateCollaborator = async (_id: string, updatedData: ICollaboratorUpdate) => {
    try {
        await connectDb();

        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to update a collaborator." };
        }

        const isSuccess = await canDoCollaboratorAction("update");

        if (!isSuccess) {
            return { success: false, message: "not have permission" };
        }

        const validation = CollaboratorUpdateSchema.safeParse(updatedData);
        if (!validation.success) {
            return { success: false, message: "Invalid collaborator data.", errors: validation.error.format() };
        }

        const [existingUser, existingReferral] = await Promise.all([
            User.findOne({ email: updatedData.email, _id: { $ne: _id } }).lean(),
            Collaborator.findOne({ referralCode: updatedData.referralCode, userId: { $ne: _id } }).lean()
        ]);

        if (existingUser && String(existingUser._id) !== _id) {
            return { success: false, message: "Email đã tồn tại, vui lòng chọn email khác." };
        }

        if (existingReferral && String(existingReferral.userId) !== _id) {
            return { success: false, message: "Mã cộng tác viên đã tồn tại, vui lòng chọn mã khác." };
        }

        await Promise.all([
            User.findByIdAndUpdate(_id, {
                email: updatedData.email,
                phone: updatedData.phone,
                name: updatedData.name,
            }, { new: true }),
            Collaborator.findOneAndUpdate({ userId: _id }, {
                referralCode: updatedData.referralCode,
                comissionRate: updatedData.comissionRate
            })
        ]);

        revalidatePath("/admin/collaborators");
        return { success: true, message: "Cập nhật cộng tác viên thành công", data: null };
    } catch (error) {
        console.error(`❌ Failed to update collaborator:`, error);
        if (error instanceof ZodError) {
            return { success: false, message: "Validation error.", errors: error.format() };
        }
        return { success: false, message: "Failed to update collaborator." };
    }
};

export const getAllCollaborators = async () => {
    try {
        await connectDb();
        const collaborators = await Collaborator.find()
            .populate({ path: 'userId', select: '-password' })
            .lean();
        const transformObject = JSON.parse(JSON.stringify(collaborators));
        return transformObject as ICollaboratorDetails[];

    } catch (error) {
        console.error(`❌ Failed to get all collaborator:`, error);
        return [];
    }
};

export const getCollaboratorById = async (id: string) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return { success: false, message: "Invalid product ID." };
        }

        await connectDb();

        const collaborator = await Collaborator.findOne({ userId: id })
            .populate({ path: 'userId', select: '-password' }) // Loại bỏ password
            .lean();

        if (!collaborator) {
            return { success: false, message: "Collaborator not found." };
        }

        return {
            success: true,
            data: JSON.parse(JSON.stringify(collaborator)) as ICollaboratorDetails
        };

    } catch (error) {
        console.log(error);
        return { success: false, message: "Failed to fetch collaborator by ID." };
    }
}

export const deleteCollaborator = async (_id: string) => {
    try {
        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to delete collaborator." };
        }

        const isSuccess = await canDoCollaboratorAction("delete");

        if (!isSuccess) {
            return { success: false, message: "not have permission" };
        }

        await connectDb();

        await User.findByIdAndDelete(_id);
        await Collaborator.findOneAndDelete({ userId: _id });

        revalidatePath("/admin/collaborators");

        return { success: true, message: "Deleted successfully." };
    } catch (error) {
        console.error(`❌ Failed to delete collaborator:`, error);
        return { success: false, message: "Failed to delete collaborator." };
    }
}

export const processAffiliateCommission = async (order: IOrderDetails) => {
    try {
        if (order.status !== 'completed' || !order.referralCode) {
            return;
        }
        const collaborator = await Collaborator.findOne({ referralCode: order.referralCode });

        if (!collaborator) return;

        const commissionRate = collaborator.comissionRate || 0;
        const commissionAmount = (order.totalPrice * commissionRate) / 100;

        const commissionHistory: CommissionHistoryType = {
            orderId: order.orderId,
            orderTotal: order.totalPrice,
            commissionAmount,
            commissionRate,
            customerName: order.name,
            createdAt: new Date()
        };

        await Collaborator.findByIdAndUpdate(collaborator._id, {
            $inc: {
                totalEarnings: commissionAmount,
                totalReferrals: 1
            },
            $push: { commissionHistory }
        });

        console.log(`✅ Commission processed: ${commissionAmount} for ${collaborator.referralCode}`);
    } catch (error) {
        console.error(`❌ Failed to process commission:`, error);
    }
};

export async function getAvailableReferralCodes() {
    try {
        await connectDb();
        const affiliates = await Collaborator.find().select('referralCode').lean();
        return affiliates.map(aff => aff.referralCode) as string[];
    } catch (error) {
        console.error("❌ Failed to get referral codes:", error);
        return [];
    }
}

// export async function getCurrentAffiliateStats() {
//   try {
//     await connectDb();
//     const session = await getSession();

//     if (!session) {
//       return { success: false, message: "Bạn chưa đăng nhập." };
//     }

//     const affiliate = await Affiliate.findOne({ userId: session.userId }).lean();
//     if (!affiliate) {
//       return { success: false, message: "Bạn không phải là cộng tác viên." };
//     }

//     // Tính toán thêm một số thống kê
//     const thisMonth = new Date();
//     thisMonth.setDate(1);
//     thisMonth.setHours(0, 0, 0, 0);

//     const monthlyEarnings = affiliate.commissionHistory
//       .filter(h => new Date(h.createdAt) >= thisMonth)
//       .reduce((sum, item) => sum + item.commissionAmount, 0);

//     const monthlyReferrals = affiliate.commissionHistory
//       .filter(h => new Date(h.createdAt) >= thisMonth)
//       .length;

//     return {
//       success: true,
//       data: {
//         ...JSON.parse(JSON.stringify(affiliate)),
//         monthlyEarnings,
//         monthlyReferrals
//       }
//     };
//   } catch (error) {
//     console.error("❌ Failed to get affiliate stats:", error);
//     return { success: false, message: "Không thể lấy thông tin thống kê." };
//   }
// }

async function canDoCollaboratorAction(action: "create" | "update" | "delete") {
    const { success } = await auth.api.userHasPermission({
        headers: await headers(),
        body: {
            permission: {
                collaborator: [action]
            }
        }
    })
    return success;
}



