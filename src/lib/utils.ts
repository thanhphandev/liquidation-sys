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
