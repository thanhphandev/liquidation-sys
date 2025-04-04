import LiquidationForm from "@/components/liquidation/liquidation-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thanh Lý Sản Phẩm Long Xuyên | Thu Mua Đơn Lẻ Giá Cao",
  description: "Dịch vụ thanh lý sản phẩm đơn lẻ tại Long Xuyên - Thu mua nội thất, điện máy, đồ gia dụng với giá hợp lý. Quy trình đơn giản, thanh toán nhanh chóng.",
  keywords: [
    "thanh lý sản phẩm Long Xuyên",
    "thu mua đồ cũ Long Xuyên",
    "mua bán hàng thanh lý",
    "thanh lý nội thất đơn lẻ",
    "thanh lý điện máy Long Xuyên",
    "thanh lý đồ gia dụng",
    "bán đồ cũ giá cao",
    "thanh lý sản phẩm không dùng",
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
