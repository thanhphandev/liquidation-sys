import { ContactButtons } from "@/components/business-info/contact-link";
import { Metadata } from "next";

export const revalidate = 86400; // 24 hours

export const metadata: Metadata = {
  title: "Giới Thiệu",
  description: "Giới thiệu về cửa hàng thanh lý sản phẩm công nghệ chất lượng tại Long Xuyên",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6 text-center">Giới Thiệu Về Thanh Lý Long Xuyên</h1>

      <div className="prose max-w-none">
        <h2 className="text-2xl font-semibold mt-8 mb-4">Câu Chuyện Của Chúng Tôi</h2>
        <p className="mb-4">
          Thanh Lý Long Xuyên được thành lập vào năm 2018, với sứ mệnh mang đến cho người dùng những sản phẩm công nghệ chất lượng với mức giá hợp lý.
          Chúng tôi chuyên thu mua và bán lại các sản phẩm điện tử, máy tính, điện thoại đã qua sử dụng nhưng vẫn còn hoạt động tốt.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Tầm Nhìn & Sứ Mệnh</h2>
        <p className="mb-4">
          Tầm nhìn của chúng tôi là trở thành địa chỉ tin cậy hàng đầu trong lĩnh vực thanh lý sản phẩm công nghệ tại khu vực Long Xuyên và các tỉnh lân cận.
          Sứ mệnh của chúng tôi là kéo dài vòng đời sản phẩm công nghệ, góp phần bảo vệ môi trường và giúp người tiêu dùng tiếp cận công nghệ với chi phí hợp lý.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Cam Kết Của Chúng Tôi</h2>
        <ul className="list-disc pl-6 mb-6">
          <li className="mb-2">Kiểm tra kỹ lưỡng mọi sản phẩm trước khi đưa vào bán</li>
          <li className="mb-2">Bảo hành uy tín, rõ ràng với từng sản phẩm</li>
          <li className="mb-2">Tư vấn chân thành, không ép buộc khách hàng</li>
          <li className="mb-2">Giá cả minh bạch, hợp lý với chất lượng sản phẩm</li>
          <li className="mb-2">Hỗ trợ kỹ thuật sau bán hàng</li>
        </ul>

        <ContactButtons />
      </div>
    </div>
  );
}
