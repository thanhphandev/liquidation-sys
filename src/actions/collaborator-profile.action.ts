'use server'

import { connectDb } from "@/lib/mongodb";
import { BankInfoSchema } from "@/lib/validator";
import { Collaborator } from "@/models/collaborator.model";
import type { BankInfoType, ICollaboratorDetails } from "@/types";
import { getSession } from "./auth.action";
import { revalidatePath } from "next/cache";
import { ZodError } from "zod";

export const updateBankInfo = async (bankInfo: BankInfoType) => {
  try {
    await connectDb();

    const session = await getSession();
    if (!session) {
      return { success: false, message: "You must be logged in to update bank information." };
    }

    const validation = BankInfoSchema.safeParse(bankInfo);
    if (!validation.success) {
      return { success: false, message: "Invalid bank information.", errors: validation.error.format() };
    }

    await Collaborator.findOneAndUpdate(
      { userId: session.user.id },
      { bankInfo },
      { new: true }
    );

    revalidatePath('/collaborator/profile');
    return { success: true, message: "Cập nhật thông tin ngân hàng thành công" };
  } catch (error) {
    console.error(`❌ Failed to update bank information:`, error);
    if (error instanceof ZodError) {
      return { success: false, message: "Validation error.", errors: error.format() };
    }
    return { success: false, message: "Failed to update bank information." };
  }
};

export const requestWithdrawal = async (amount: number) => {
  try {
    await connectDb();

    const session = await getSession();
    if (!session) {
      return { success: false, message: "Bạn phải đăng nhập khi thao tác hành động này." };
    }

    const collaborator = await Collaborator.findOne({ userId: session.user.id });

    if (!collaborator) {
      return { success: false, message: "Không tài thấy profile của bạn." };
    }

    if (!collaborator.bankInfo?.accountNumber) {
      return { success: false, message: "Hãy cập nhật thông tin ngân hàng trước khi gửi yêu cầu" };
    }

    if (collaborator.balance < amount) {
      return { success: false, message: "Số dư tài khoản của bạn không đủ." };
    }

    const withdrawalRequest = {
      amount: amount,
      status: 'pending',
      bankInfo: collaborator.bankInfo,
      note: '',
      createdAt: new Date()
    };

    await Collaborator.findByIdAndUpdate(collaborator._id, {
      $push: { withdrawalHistory: withdrawalRequest },
      $inc: { balance: -amount }
    });

    revalidatePath('/collaborator/dashboard');
    revalidatePath('/collaborator/withdrawals');
    revalidatePath('/admin/withdrawals');

    return { success: true, message: "Yêu cầu rút tiền đã được gửi đi thành công" };
  } catch (error) {
    console.error(`❌ Failed to submit withdrawal request:`, error);
    if (error instanceof ZodError) {
      return { success: false, message: "Validation error.", errors: error.format() };
    }
    return { success: false, message: "Failed to submit withdrawal request." };
  }
};

export const getCollaboratorProfile = async () => {
  try {
    await connectDb();
    
    const session = await getSession();
    if (!session) {
      return null;
    }

    const collaborator = await Collaborator.findOne({ userId: session.user.id })
      .populate({ path: 'userId', select: '-password' })
      .lean();

    if (!collaborator) {
      return null;
    }

    return JSON.parse(JSON.stringify(collaborator)) as ICollaboratorDetails;
  } catch (error) {
    console.error(`❌ Failed to get collaborator profile:`, error);
    return null;
  }
};

export const getCollaboratorStats = async () => {
  try {
    await connectDb();
    
    const session = await getSession();
    if (!session) {
      return null;
    }

    const collaborator = await Collaborator.findOne({ userId: session.user.id }).lean();

    if (!collaborator) {
      return null;
    }

    // Calculate monthly stats
    const thisMonth = new Date();
    thisMonth.setDate(1);
    thisMonth.setHours(0, 0, 0, 0);

    const commissionHistory = collaborator.commissionHistory || [];
    const withdrawalHistory = collaborator.withdrawalHistory || [];
    
    const monthlyEarnings = commissionHistory
      .filter(h => new Date(h.createdAt) >= thisMonth)
      .reduce((sum, item) => sum + item.commissionAmount, 0);

    const monthlyReferrals = commissionHistory
      .filter(h => new Date(h.createdAt) >= thisMonth)
      .length;

    const pendingWithdrawals = withdrawalHistory
      .filter(w => w.status === 'pending')
      .reduce((sum, item) => sum + item.amount, 0);

    const recentWithdrawals = withdrawalHistory
      .filter(w => w.status === 'completed')
      .slice(0, 5);

    return {
      balance: collaborator.balance,
      totalReferrals: collaborator.totalReferrals,
      commissionRate: collaborator.commissionRate,
      monthlyEarnings,
      monthlyReferrals,
      pendingWithdrawals,
      recentWithdrawals
    };
  } catch (error) {
    console.error(`❌ Failed to get collaborator stats:`, error);
    return null;
  }
};

export const changeReferralCode = async (newReferralCode: string) => {
  try {
    await connectDb();

    const session = await getSession();
    if (!session) {
      return { success: false, message: "You must be logged in to change referral code." };
    }

    const collaborator = await Collaborator.findOne({ userId: session.user.id });
    if (!collaborator) {
      return { success: false, message: "Không tìm thấy cộng tác viên." };
    }

    if (collaborator.referralCode === newReferralCode) {
      return { success: false, message: "Mã mới nhập không được giống mã cũ" };
    }

    const existingReferralCode = await Collaborator.findOne({ referralCode: newReferralCode });
    if (existingReferralCode) {
      return { success: false, message: "Mã này đã được sử dụng! Hãy chọn mã khác." };
    }

    collaborator.referralCode = newReferralCode;
    await collaborator.save();

    revalidatePath('/collaborator/profile');
    return { success: true, message: "Cập nhật mã giới thiệu thành công" };
  } catch (error) {
    console.error(`❌ Failed to update referral code:`, error);
    return { success: false, message: "Failed to update referral code." };
  }
}
