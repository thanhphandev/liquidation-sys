import LiquidationForm from "@/components/liquidation/liquidation-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thanh lý sản phẩm",
  description: "Đăng ký thanh lý sản phẩm, thanh lý nội thất, điện máy, quần áo",
  keywords: [
    "thanh lý sản phẩm",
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
        <LiquidationForm type="san_pham" />
      </div>
    </div>
  )
}
