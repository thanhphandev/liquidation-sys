import { ContactButtons } from "@/components/business-info/contact-link";
import { Metadata } from "next";

export const revalidate = 86400; // 24 hours

export const metadata: Metadata = {
  title: "giới thiệu về thanh lý long xuyên",
  description: "Tìm hiểu về Thanh Lý Long Xuyên - Nền tảng mua bán và trao đổi hàng thanh lý uy tín tại Long Xuyên và khu vực lân cận.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-6 py-10 max-w-5xl">
      <h1 className="text-4xl font-bold text-center mb-8">Giới Thiệu Về Thanh Lý Long Xuyên</h1>

      <div className="prose max-w-none">
        <h2 className="text-2xl font-semibold mt-8 mb-4">Về Chúng Tôi</h2>
        <p className="mb-4">
          Thành lập năm 2014, <strong>Thanh Lý Long Xuyên</strong> chuyên thu mua trọn gói từ quán ăn, nhà hàng, gia đình và cung cấp các sản phẩm thanh lý chất lượng.
          Chúng tôi cam kết mang đến những mặt hàng nội thất gia đình, bàn ghế hàng quán và dụng cụ dân dụng với giá cả hợp lý.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cột Mốc Quan Trọng</h2>
        <p className="mb-4">
          Tháng 04/2025 đánh dấu bước tiến quan trọng với sự ra mắt của <strong>ThanhLýLongXuyen.com</strong>, giúp khách hàng dễ dàng tìm kiếm, lựa chọn
          và sở hữu những sản phẩm thanh lý chất lượng với trải nghiệm mua sắm thuận tiện.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Tầm Nhìn</h2>
        <p className="mb-4">
          Chúng tôi hướng tới mục tiêu trở thành <strong>sàn giao dịch hàng thanh lý hàng đầu</strong> tại Long Xuyên và khu vực lân cận,
          mang đến giải pháp mua sắm thông minh, tiết kiệm và bền vững.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Sứ Mệnh</h2>
        <p className="mb-4">
          Chúng tôi cam kết mang lại <strong>Uy Tín - Chất Lượng - Giá Trị</strong> đến khách hàng với phương châm:
        </p>
        <ul className="list-disc pl-6 mb-6">
          <li className="mb-2">Cung cấp sản phẩm thanh lý với giá cạnh tranh</li>
          <li className="mb-2">Đảm bảo chất lượng và kiểm định sản phẩm trước khi bán</li>
          <li className="mb-2">Dịch vụ tư vấn tận tâm, hỗ trợ khách hàng sau mua</li>
          <li className="mb-2">Mô hình giao dịch minh bạch, an toàn</li>
        </ul>

        <ContactButtons />
      </div>
    </div>
  );
}
