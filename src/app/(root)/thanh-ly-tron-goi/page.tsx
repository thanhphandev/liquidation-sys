import LiquidationForm from "@/components/liquidation/liquidation-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dịch Vụ Thanh Lý Trọn Gói Long Xuyên - Thu Mua Tận Nơi",
  description: "Dịch vụ thanh lý trọn gói tại Long Xuyên - Thu mua tận nơi các loại nội thất, điện máy, quần áo. Báo giá nhanh chóng, thanh toán liền tay. Liên hệ ngay!",
  keywords: [
    "thanh lý trọn gói Long Xuyên",
    "dịch vụ thanh lý Long Xuyên",
    "thu mua hàng thanh lý",
    "thanh lý nội thất tận nơi",
    "thanh lý điện máy Long Xuyên",
    "thanh lý quán ăn nhà hàng",
    "thanh lý đồ cũ giá cao",
    "báo giá thanh lý trọn gói",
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
