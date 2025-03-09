import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import slugify from "slugify"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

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