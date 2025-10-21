'use server'

import { connectDb } from "@/lib/mongodb";
import { CollaboratorInputSchema, CollaboratorUpdateSchema } from "@/lib/validator";
import { User } from "@/models/user.model";
import type {
    ICollaboratorDetails,
    ICollaboratorInput,
    ICollaboratorUpdate,
    IOrderDetails,
    CommissionHistoryType,
    IWithdrawalRequestDetails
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
            return { success: false, message: "Không đủ quyền hạn" };
        }

        const validation = CollaboratorInputSchema.safeParse(collaborator);
        if (!validation.success) {
            return { success: false, message: `Dữ`, errors: validation.error.format() };
        }

        const [existingUser, existingReferral] = await Promise.all([
            User.findOne({ email: collaborator.email }).lean(),
            Collaborator.findOne({ referralCode: collaborator.referralCode.toUpperCase() }).lean()
        ]);

        if (existingUser) {
            return { success: false, message: "Email đã tồn tại, vui lòng chọn email khác." };
        }
        if (existingReferral) {
            return { success: false, message: "Mã cộng tác viên đã tồn tại, vui lòng chọn mã khác." };
        }

        const passwordStatus = await checkBreachedPassword(collaborator.password);
        if (passwordStatus === "pwned") {
            return { success: false, message: "Mật khẩu của bạn không bảo mật, vui lòng chọn mật khẩu khác." };
        }

        const userData = {
            name: collaborator.name,
            email: collaborator.email,
            password: collaborator.password,
            role: "collaborator" as const,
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
            referralCode: collaborator.referralCode.toUpperCase(),
            commissionRate: collaborator.commissionRate,
            commissionHistory: []
        });

        revalidatePath('/admin/collaborators');

        return { success: true, message: 'Tạo cộng tác viên thành công', data: null };
    } catch (error) {
        console.error(`❌ Failed to create collaborator:`, error);
        if (error instanceof ZodError) {
            return { success: false, message: "Validation error.", errors: error.format() };
        }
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
            return { success: false, message: "Không đủ quyền hạn" };
        }

        const validation = CollaboratorUpdateSchema.safeParse(updatedData);
        if (!validation.success) {
            return { success: false, message: "Invalid collaborator data.", errors: validation.error.format() };
        }

        const [existingUser, existingReferral] = await Promise.all([
            User.findOne({ email: updatedData.email, _id: { $ne: _id } }).lean(),
            Collaborator.findOne({ referralCode: updatedData.referralCode.toUpperCase(), userId: { $ne: _id } }).lean()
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
                referralCode: updatedData.referralCode.toUpperCase(),
                commissionRate: updatedData.commissionRate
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
            return null;
        }

        await connectDb();

        const collaborator = await Collaborator.findOne({ userId: id })
            .populate({ path: 'userId', select: '-password' }) // Loại bỏ password
            .lean();

        if (!collaborator) {
            return null;
        }

        const transformObject = JSON.parse(JSON.stringify(collaborator));
        return transformObject as ICollaboratorDetails;
    } catch (error) {
        console.log(error);
        return null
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
            return { success: false, message: "Không đủ quyền hạn" };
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

export const processAffiliateCommission = async (order: IOrderDetails, note?: string) => {
    try {
        if (order.status === 'pending' || !order.referralCode) {
            return;
        }

        const collaborator = await Collaborator.findOne({ referralCode: order.referralCode });
        if (!collaborator) return;

        const commissionRate = collaborator.commissionRate || 0;
        const commissionAmount = (order.totalPrice * commissionRate) / 100;

        const commissionHistory: CommissionHistoryType = {
            orderId: order.orderId,
            status: order.status,
            orderTotal: order.totalPrice,
            commissionAmount,
            commissionRate,
            customerName: order.name,
            note: note || "",
            createdAt: new Date()
        };

        await Collaborator.findByIdAndUpdate(collaborator._id, {
            $inc: {
                balance: commissionAmount,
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


export const processWithdrawalRequest = async (
    userId: string,
    withdrawalId: string,
    status: 'completed' | 'rejected',
    note?: string
) => {
    try {
        // Kết nối database
        await connectDb();

        // Kiểm tra phiên đăng nhập
        const session = await getSession();
        if (!session) {
            return {
                success: false,
                message: 'Bạn phải đăng nhập để thực hiện hành động này.'
            };
        }

        // Validate IDs
        if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(withdrawalId)) {
            return {
                success: false,
                message: 'ID không hợp lệ. Vui lòng kiểm tra lại thông tin.'
            };
        }

        const collaborator = await Collaborator.findOne(
            {
                userId: userId,
                'withdrawalHistory._id': withdrawalId,
                'withdrawalHistory.status': 'pending',
            },
            {
                balance: 1,
                'withdrawalHistory.$': 1
            }
        ).lean();

        if (!collaborator || !collaborator.withdrawalHistory?.length) {
            return {
                success: false,
                message: 'Không tìm thấy giao dịch hoặc giao dịch đã được xử lý trước đó.'
            };
        }

        const withdrawal = collaborator.withdrawalHistory[0];

        const updateData: {
            $set: {
                'withdrawalHistory.$.status': 'completed' | 'rejected';
                'withdrawalHistory.$.processedAt': Date;
                'withdrawalHistory.$.note'?: string;
                'withdrawalHistory.$.processedBy': string;
            };
            $inc?: { balance: number };
        } = {
            $set: {
                'withdrawalHistory.$.status': status,
                'withdrawalHistory.$.processedAt': new Date(),
                'withdrawalHistory.$.processedBy': session.user.name || 'Admin',
            },
        };

        if (note?.trim()) {
            updateData.$set['withdrawalHistory.$.note'] = note.trim();
        }

        if (status === 'rejected') {
            updateData.$inc = { balance: withdrawal.amount };

            console.log(`Hoàn tiền ${withdrawal.amount} vào tài khoản của cộng tác viên`);
        }

        const result = await Collaborator.updateOne(
            {
                userId: userId,
                'withdrawalHistory._id': withdrawalId,
                'withdrawalHistory.status': 'pending'
            },
            updateData
        );

        if (result.matchedCount === 0) {
            return {
                success: false,
                message: 'Không thể cập nhật giao dịch. Giao dịch có thể đã được xử lý trước đó.'
            };
        }

        if (result.modifiedCount === 0) {
            return {
                success: false,
                message: 'Không có thay đổi nào được áp dụng cho giao dịch này.'
            };
        }

        // Revalidate data để cập nhật UI
        revalidatePath('/admin/withdrawals');

        const actionText = status === 'completed' ? 'thanh toán' : 'từ chối';
        return {
            success: true,
            message: `Đã ${actionText} yêu cầu rút tiền thành công.`,
        };
    } catch (error) {
        console.log('Lỗi xử lý yêu cầu rút tiền', error);

        return {
            success: false,
            message: 'Có lỗi xảy ra khi xử lý yêu cầu. Vui lòng thử lại sau.'
        };
    }
};

export const getAllWithdrawalRequests = async () => {
    try {
        const withdrawals = await Collaborator.aggregate([
            { $unwind: '$withdrawalHistory' },
            { $sort: { 'withdrawalHistory.createdAt': -1 } },
            {
                $project: {
                    _id: '$withdrawalHistory._id',
                    amount: '$withdrawalHistory.amount',
                    status: '$withdrawalHistory.status',
                    bankInfo: '$withdrawalHistory.bankInfo',
                    note: '$withdrawalHistory.note',
                    processedAt: '$withdrawalHistory.processedAt',
                    processedBy: '$withdrawalHistory.processedBy',
                    createdAt: '$withdrawalHistory.createdAt',
                    userId: '$userId'
                }
            }
        ]);

        return JSON.parse(JSON.stringify(withdrawals)) as IWithdrawalRequestDetails[] || [];
    } catch (error) {
        console.error('❌ Lỗi khi lấy danh sách rút tiền:', error);
        return [];
    }
};
