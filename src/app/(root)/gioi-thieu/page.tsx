import { ContactButtons } from "@/components/business-info/contact-link";
import { Metadata } from "next";

export const revalidate = 86400; // 24 hours

export const metadata: Metadata = {
  title: "Giới Thiệu Về Thanh Lý Long Xuyên - Địa Chỉ Thanh Lý Uy Tín",
  description: "Khám phá Thanh Lý Long Xuyên - Đơn vị chuyên mua bán, trao đổi hàng thanh lý chất lượng tại Long Xuyên và khu vực lân cận. Uy tín, giá tốt, dịch vụ tận tâm!",
  keywords: [
    "Thanh Lý Long Xuyên",
    "hàng thanh lý Long Xuyên",
    "lịch sử Thanh Lý Long Xuyên",
    "đơn vị thanh lý uy tín",
    "dịch vụ thanh lý chuyên nghiệp",
    "thu mua hàng thanh lý Long Xuyên",
    "địa chỉ thanh lý Long Xuyên",
    "giới thiệu dịch vụ thanh lý",
  ],
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-6 py-10 max-w-5xl">
      <h1 className="text-4xl font-bold text-center mb-8">Giới Thiệu Về Thanh Lý Long Xuyên</h1>

      <div className="prose max-w-none">
        <h2 className="text-2xl font-semibold mt-8 mb-4">Thanh Lý Long Xuyên Là Ai?</h2>
        <p className="mb-4">
          Ra đời từ năm 2014, <strong>Thanh Lý Long Xuyên</strong> tự hào là đơn vị hàng đầu chuyên thu mua trọn gói và cung cấp các sản phẩm thanh lý chất lượng tại Long Xuyên. 
          Chúng tôi phục vụ đa dạng nhu cầu từ gia đình, quán ăn, nhà hàng với các mặt hàng như nội thất, bàn ghế, và dụng cụ dân dụng, tất cả đều đảm bảo giá cả phải chăng.
          Nếu bạn đang tìm kiếm địa chỉ thanh lý uy tín tại Long Xuyên, chúng tôi chính là lựa chọn lý tưởng!
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Hành Trình Phát Triển Của Thanh Lý Long Xuyên</h2>
        <p className="mb-4">
          Tháng 04/2025 là cột mốc đáng nhớ khi <strong>Thanh Lý Long Xuyên</strong> chính thức ra mắt website <strong>ThanhLyLongXuyen.com</strong>. 
          Nền tảng này giúp khách hàng dễ dàng khám phá và mua sắm các sản phẩm thanh lý chất lượng chỉ với vài cú nhấp chuột. 
          Đây là bước tiến lớn, khẳng định vị thế của chúng tôi trong lĩnh vực thanh lý tại Long Xuyên và khu vực lân cận.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Tầm Nhìn Của Thanh Lý Long Xuyên</h2>
        <p className="mb-4">
          Chúng tôi đặt mục tiêu trở thành <strong>sàn giao dịch hàng thanh lý số 1 tại Long Xuyên</strong>, mang đến giải pháp mua sắm thông minh, tiết kiệm và thân thiện với môi trường. 
          Với sự phát triển không ngừng, Thanh Lý Long Xuyên mong muốn mở rộng dịch vụ để phục vụ khách hàng tốt hơn mỗi ngày.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Sứ Mệnh Của Thanh Lý Long Xuyên</h2>
        <p className="mb-4">
          <strong>Thanh Lý Long Xuyên</strong> cam kết mang đến giá trị thực sự cho khách hàng thông qua <strong>Uy Tín - Chất Lượng - Giá Cạnh Tranh</strong>. 
          Phương châm hoạt động của chúng tôi bao gồm:
        </p>
        <ul className="list-disc pl-6 mb-6">
          <li className="mb-2">Cung cấp sản phẩm thanh lý giá tốt nhất tại Long Xuyên</li>
          <li className="mb-2">Kiểm định chất lượng kỹ lưỡng trước khi đến tay khách hàng</li>
          <li className="mb-2">Hỗ trợ tư vấn tận tình, dịch vụ hậu mãi chu đáo</li>
          <li className="mb-2">Giao dịch minh bạch, an toàn và nhanh chóng</li>
        </ul>

        <p className="mb-4">
          Hãy liên hệ ngay với <strong>Thanh Lý Long Xuyên</strong> để trải nghiệm dịch vụ thanh lý chuyên nghiệp và sở hữu những sản phẩm chất lượng với mức giá hợp lý nhất!
        </p>

        <ContactButtons />
      </div>
    </div>
  );
}