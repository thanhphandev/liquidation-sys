import LiquidationForm from "@/components/liquidation/liquidation-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thanh lý trọn gói",
  description: "Đăng ký thanh lý tron gói, thanh lý nội thất, điện máy, quần áo",
  keywords: [
    "thanh lý tron gói",
    "thanh lý nội thất",
    "thanh lý điện máy",
    "thanh lý quần áo",
    "thanh lý đồ cũ",
    "thanh lý giá rẻ",
  ],
}
export default function Page() {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main content */}
        <LiquidationForm type="tron_goi" />
      </div>
    </div>
  )
}
