import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import slugify from "slugify"
import FingerprintJS from "@fingerprintjs/fingerprintjs";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getFingerprint = async () => {
  const fp = await FingerprintJS.load();
  const result = await fp.get();
  return result.visitorId;
};

export const generateSlug = (text: string) => {
    return slugify(text, {
        replacement: '-',
        lower: true,
        locale: 'vi',
        strict: true,
    })
}

export function formatMoney(amount: number): string {
  return amount.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
}

export function formatDate(dateString: Date, includeTime: boolean = false): string {
  const date = new Date(dateString);
  const formattedDate = date.toLocaleDateString('vi-VN');

  if (includeTime) {
    const formattedTime = date.toLocaleTimeString('vi-VN');
    return `${formattedDate} ${formattedTime}`;
  }

  return formattedDate;
}

export function getFormattedIP(ip: string) {
  if (!ip) return "UNKNOWN";
  return ip.startsWith("::ffff:") ? ip.substring(7) : ip;
}

export const getStatusStyle = (status: string) => {
  const statusMap: Record<string, { color: string; text: string }> = {
      pending: {
          color: "bg-yellow-100 text-yellow-800 border-yellow-200",
          text: "Chờ xử lý"
      },
      completed: {
          color: "bg-green-100 text-green-800 border-green-200",
          text: "Thành công"
      },
      cancelled: {
          color: "bg-red-100 text-red-800 border-red-200",
          text: "Thất bại"
      }
  };

  return statusMap[status] || {
      color: "bg-gray-100 text-gray-800 border-gray-200",
      text: status
  };
};

export function generateReferralCode() {
  const characters = 'ABCDEFGHIJKLMNPQRSTUVWXYZ123456789';
  const length = 8;
  let result = '';
  
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  
  return result;
}

export function generateShareUrl(referralCode: string, slug?: string) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://thanhlylongxuyen.com";
  const referralLink = baseUrl + (slug ? `/${slug}` : "") + `?ref=${referralCode.toLowerCase()}`;
  return referralLink;
}