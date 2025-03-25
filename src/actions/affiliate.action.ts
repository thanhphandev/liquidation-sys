'use server';

import { connectDb } from "@/lib/mongodb";
import { Affiliate, AffiliateType, CommissionHistoryType } from "@/models/affiliate.model";
import { Order } from "@/models/order.model";
import { Settings } from "@/models/setting.model";
import { User } from "@/models/user.model";
import { getSession } from "./auth.action";
import { revalidatePath } from "next/cache";
import { generateReferralCode } from "@/lib/utils";
import { IOrderDetails } from "@/types";

// Lấy thông tin cộng tác viên theo userId
export async function getAffiliateByUserId(userId: string) {
  try {
    await connectDb();
    const affiliate = await Affiliate.findOne({ userId }).lean();
    return {
      success: true,
      data: affiliate ? JSON.parse(JSON.stringify(affiliate)) : null
    };
  } catch (error) {
    console.error("❌ Failed to get affiliate:", error);
    return { success: false, message: "Không thể lấy thông tin cộng tác viên." };
  }
}

// Lấy thông tin cộng tác viên theo referralCode
export async function getAffiliateByReferralCode(referralCode: string) {
  try {
    await connectDb();
    const affiliate = await Affiliate.findOne({ referralCode }).lean();
    return affiliate ? JSON.parse(JSON.stringify(affiliate)) : null;
  } catch (error) {
    console.error("❌ Failed to get affiliate by code:", error);
    return null;
  }
}

// Lấy danh sách tất cả mã giới thiệu có hiệu lực
export async function getAvailableReferralCodes() {
  try {
    await connectDb();
    const affiliates = await Affiliate.find({ isActive: true }).select('referralCode').lean();
    return affiliates.map(aff => aff.referralCode);
  } catch (error) {
    console.error("❌ Failed to get referral codes:", error);
    return [];
  }
}

// Đăng ký làm cộng tác viên
export async function registerAsAffiliate() {
  try {
    await connectDb();
    const session = await getSession();
    
    if (!session) {
      return { success: false, message: "Bạn chưa đăng nhập." };
    }
    
    // Kiểm tra xem người dùng đã là cộng tác viên chưa
    const existingAffiliate = await Affiliate.findOne({ userId: session.userId });
    if (existingAffiliate) {
      return { success: false, message: "Bạn đã là cộng tác viên." };
    }
    
    // Tạo mã giới thiệu duy nhất
    let referralCode;
    let isUnique = false;
    
    while (!isUnique) {
      referralCode = generateReferralCode();
      const existingCode = await Affiliate.findOne({ referralCode });
      isUnique = !existingCode;
    }
    
    // Tạo cộng tác viên mới
    const newAffiliate = await Affiliate.create({
      userId: session.userId,
      referralCode,
      totalEarnings: 0,
      totalReferrals: 0,
      commissionHistory: []
    });
    
    revalidatePath("/affiliate/dashboard");
    return {
      success: true,
      message: "Đăng ký cộng tác viên thành công",
      data: JSON.parse(JSON.stringify(newAffiliate))
    };
  } catch (error) {
    console.error("❌ Failed to register affiliate:", error);
    return { success: false, message: "Không thể đăng ký làm cộng tác viên." };
  }
}

// Xử lý hoa hồng khi đơn hàng được hoàn thành
export async function processAffiliateCommission(order: IOrderDetails) {
  try {
    if (order.status !== 'completed' || !order.referralCode) {
      return { success: false };
    }
    
    await connectDb();
    
    // Tìm cộng tác viên theo mã giới thiệu
    const affiliate = await Affiliate.findOne({ referralCode: order.referralCode });
    if (!affiliate) {
      return { success: false, message: "Mã giới thiệu không hợp lệ" };
    }
    
    // Lấy tỷ lệ hoa hồng từ cài đặt
    const settings = await Settings.findOne();
    if (!settings) {
      return { success: false, message: "Không tìm thấy cài đặt hệ thống" };
    }
    
    const commissionRate = settings.affiliateCommissionRate / 100;
    const commissionAmount = order.totalPrice * commissionRate;
    
    // Thêm lịch sử hoa hồng
    const commissionHistory: CommissionHistoryType = {
      orderId: order.orderId,
      orderTotal: order.totalPrice,
      commissionAmount,
      commissionRate: settings.affiliateCommissionRate,
      customerName: order.name,
      createdAt: new Date()
    };
    
    // Cập nhật thông tin cộng tác viên
    await Affiliate.findByIdAndUpdate(
      affiliate._id,
      {
        $inc: {
          totalEarnings: commissionAmount,
          totalReferrals: 1
        },
        $push: { commissionHistory }
      }
    );
    
    return { success: true };
  } catch (error) {
    console.error("❌ Failed to process affiliate commission:", error);
    return { success: false, message: "Lỗi xử lý hoa hồng cộng tác viên" };
  }
}

// Lấy danh sách tất cả cộng tác viên (cho admin)
export async function getAllAffiliates() {
  try {
    await connectDb();
    
    const affiliates = await Affiliate.find().populate('userId', 'name email phone').lean();
    return {
      success: true,
      data: JSON.parse(JSON.stringify(affiliates))
    };
  } catch (error) {
    console.error("❌ Failed to get all affiliates:", error);
    return { success: false, message: "Không thể lấy danh sách cộng tác viên." };
  }
}

// Lấy thống kê cộng tác viên hiện tại
export async function getCurrentAffiliateStats() {
  try {
    await connectDb();
    const session = await getSession();
    
    if (!session) {
      return { success: false, message: "Bạn chưa đăng nhập." };
    }
    
    const affiliate = await Affiliate.findOne({ userId: session.userId }).lean();
    if (!affiliate) {
      return { success: false, message: "Bạn không phải là cộng tác viên." };
    }
    
    // Tính toán thêm một số thống kê
    const thisMonth = new Date();
    thisMonth.setDate(1);
    thisMonth.setHours(0, 0, 0, 0);
    
    const monthlyEarnings = affiliate.commissionHistory
      .filter(h => new Date(h.createdAt) >= thisMonth)
      .reduce((sum, item) => sum + item.commissionAmount, 0);
    
    const monthlyReferrals = affiliate.commissionHistory
      .filter(h => new Date(h.createdAt) >= thisMonth)
      .length;
    
    return {
      success: true,
      data: {
        ...JSON.parse(JSON.stringify(affiliate)),
        monthlyEarnings,
        monthlyReferrals
      }
    };
  } catch (error) {
    console.error("❌ Failed to get affiliate stats:", error);
    return { success: false, message: "Không thể lấy thông tin thống kê." };
  }
}
