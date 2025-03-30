'use server'

import { connectDb } from "@/lib/mongodb";
import { BankInfoSchema, WithdrawalRequestSchema } from "@/lib/validator";
import { Collaborator } from "@/models/collaborator.model";
import type { BankInfoType, IWithdrawalRequestInput, ICollaboratorDetails } from "@/types";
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

export const requestWithdrawal = async (withdrawalData: IWithdrawalRequestInput) => {
  try {
    await connectDb();

    const session = await getSession();
    if (!session) {
      return { success: false, message: "You must be logged in to request a withdrawal." };
    }

    const validation = WithdrawalRequestSchema.safeParse(withdrawalData);
    if (!validation.success) {
      return { success: false, message: "Invalid withdrawal request.", errors: validation.error.format() };
    }

    const collaborator = await Collaborator.findOne({ userId: session.user.id });

    if (!collaborator) {
      return { success: false, message: "Collaborator profile not found." };
    }

    if (!collaborator.bankInfo?.accountNumber) {
      return { success: false, message: "Please update your bank information before requesting a withdrawal." };
    }

    if (collaborator.balance < withdrawalData.amount) {
      return { success: false, message: "Insufficient balance for withdrawal." };
    }

    const withdrawalRequest = {
      amount: withdrawalData.amount,
      status: 'pending',
      bankInfo: collaborator.bankInfo,
      note: withdrawalData.note || '',
      createdAt: new Date()
    };

    await Collaborator.findByIdAndUpdate(collaborator._id, {
      $push: { withdrawalHistory: withdrawalRequest },
      $inc: { balance: -withdrawalData.amount }
    });

    revalidatePath('/collaborator/dashboard');
    revalidatePath('/collaborator/withdrawals');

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
      return { success: false, message: "Collaborator profile not found." };
    }

    if (collaborator.referralCode === newReferralCode) {
      return { success: false, message: "New referral code cannot be the same as the current one." };
    }

    const existingReferralCode = await Collaborator.findOne({ referralCode: newReferralCode });
    if (existingReferralCode) {
      return { success: false, message: "This referral code is already in use." };
    }

    collaborator.referralCode = newReferralCode;
    await collaborator.save();

    revalidatePath('/collaborator/profile');
    return { success: true, message: "Referral code updated successfully" };
  } catch (error) {
    console.error(`❌ Failed to update referral code:`, error);
    return { success: false, message: "Failed to update referral code." };
  }
}

// export const processWithdrawalRequest = async (collaboratorId: string, withdrawalId: string, status: 'completed' | 'rejected') => {
//   try {
//     await connectDb();
    
//     const session = await getSession();
//     if (!session) {
//       return { success: false, message: "You must be logged in." };
//     }

//     if (!mongoose.Types.ObjectId.isValid(collaboratorId) || !mongoose.Types.ObjectId.isValid(withdrawalId)) {
//       return { success: false, message: "Invalid ID format." };
//     }

//     const collaborator = await Collaborator.findById(collaboratorId);
//     if (!collaborator) {
//       return { success: false, message: "Collaborator not found." };
//     }

//     const withdrawal = collaborator.withdrawalHistory.id(withdrawalId);
//     if (!withdrawal) {
//       return { success: false, message: "Withdrawal request not found." };
//     }

//     if (withdrawal.status !== 'pending') {
//       return { success: false, message: "This withdrawal request has already been processed." };
//     }

//     // If rejected, add the amount back to balance
//     if (status === 'rejected') {
//       collaborator.balance += withdrawal.amount;
//     }

//     withdrawal.status = status;
//     withdrawal.processedAt = new Date();
//     await collaborator.save();

//     revalidatePath('/admin/collaborators');
//     return { success: true, message: `Withdrawal request ${status} successfully.` };
//   } catch (error) {
//     console.error(`❌ Failed to process withdrawal request:`, error);
//     return { success: false, message: "Failed to process withdrawal request." };
//   }
// };
