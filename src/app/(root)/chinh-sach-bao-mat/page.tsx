import { ContactButtons } from "@/components/business-info/contact-link";
import { Metadata } from "next";

export const revalidate = 86400

export const metadata: Metadata = {
  title: "Chính Sách Bảo Mật",
  description: "Chính sách bảo mật thông tin khách hàng tại Thanh Lý Long Xuyên",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-800">
        Chính Sách Bảo Mật
      </h1>

      <div className="prose prose-lg max-w-none bg-white rounded-xl shadow-sm p-6 md:p-8">
        <p className="text-gray-500 italic mb-6">
          Cập nhật lần cuối: 02/04/2024
        </p>

        <div className="mb-8">
          <p className="mb-4 text-gray-700 leading-relaxed">
            Tại Thanh Lý Long Xuyên, chúng tôi đặt sự riêng tư và bảo mật thông tin của khách hàng lên hàng đầu.
            Chính sách này được xây dựng nhằm minh bạch hóa quy trình thu thập, sử dụng và bảo vệ thông tin cá nhân
            của quý khách khi truy cập và sử dụng dịch vụ của chúng tôi.
          </p>
        </div>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 pb-2 border-b border-gray-200">
            1. Thông Tin Chúng Tôi Thu Thập
          </h2>
          <p className="mb-3 text-gray-700">
            Để phục vụ quý khách tốt nhất, chúng tôi có thể thu thập các thông tin sau:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
            <li>
              <span className="font-medium">Thông tin cá nhân:</span> Họ tên, số điện thoại liên hệ, địa chỉ email, địa chỉ giao hàng
            </li>
            <li>
              <span className="font-medium">Thông tin giao dịch:</span> Chi tiết phương thức thanh toán, lịch sử mua hàng và đơn hàng
            </li>
            <li>
              <span className="font-medium">Thông tin tương tác:</span> Cách quý khách tương tác với website của chúng tôi, thời gian truy cập, các trang đã xem
            </li>
            <li>
              <span className="font-medium">Thông tin kỹ thuật:</span> Loại thiết bị, hệ điều hành, trình duyệt web đang sử dụng
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 pb-2 border-b border-gray-200">
            2. Mục Đích Sử Dụng Thông Tin
          </h2>
          <p className="mb-3 text-gray-700">
            Chúng tôi sử dụng thông tin đã thu thập để:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
            <li>Xử lý đơn hàng và cung cấp dịch vụ giao hàng một cách hiệu quả</li>
            <li>Nâng cao trải nghiệm khách hàng và cải thiện chất lượng dịch vụ</li>
            <li>Thông báo đến quý khách về sản phẩm mới, chương trình khuyến mãi hoặc thay đổi trong dịch vụ</li>
            <li>Phân tích xu hướng tiêu dùng và hành vi người dùng nhằm tối ưu hóa sản phẩm</li>
            <li>Ngăn chặn các hoạt động gian lận và đảm bảo an ninh hệ thống</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 pb-2 border-b border-gray-200">
            3. Cam Kết Bảo Vệ Thông Tin
          </h2>
          <p className="mb-4 text-gray-700 leading-relaxed">
            Chúng tôi nghiêm túc trong việc bảo vệ thông tin cá nhân của quý khách. Các biện pháp bảo mật kỹ thuật
            và quản lý được áp dụng nhằm ngăn chặn mọi hình thức truy cập trái phép, sử dụng không đúng mục đích
            hoặc tiết lộ thông tin. Tuy nhiên, cần lưu ý rằng không có phương thức truyền tải qua internet hoặc
            lưu trữ điện tử nào có thể đảm bảo an toàn tuyệt đối.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 pb-2 border-b border-gray-200">
            4. Chính Sách Chia Sẻ Thông Tin
          </h2>
          <p className="mb-3 text-gray-700">
            Chúng tôi cam kết không bán, cho thuê hay trao đổi thông tin cá nhân của quý khách với bất kỳ bên thứ ba nào.
            Thông tin chỉ được chia sẻ trong các trường hợp sau:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
            <li>Với đơn vị vận chuyển đối tác để thực hiện giao hàng</li>
            <li>Với đối tác thanh toán để xử lý các giao dịch tài chính</li>
            <li>Với cơ quan nhà nước có thẩm quyền khi có yêu cầu theo quy định pháp luật</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 pb-2 border-b border-gray-200">
            5. Quyền Của Khách Hàng
          </h2>
          <p className="mb-3 text-gray-700">
            Là khách hàng của Thanh Lý Long Xuyên, quý khách có quyền:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
            <li>Yêu cầu truy cập và xem xét thông tin cá nhân mà chúng tôi lưu trữ</li>
            <li>Yêu cầu cập nhật hoặc điều chỉnh thông tin không chính xác</li>
            <li>Yêu cầu xóa thông tin cá nhân khỏi hệ thống của chúng tôi</li>
            <li>Từ chối nhận thông tin tiếp thị trực tiếp</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 pb-2 border-b border-gray-200">
            6. Thay Đổi Chính Sách
          </h2>
          <p className="mb-4 text-gray-700 leading-relaxed">
            Chính sách bảo mật này có thể được điều chỉnh định kỳ để phù hợp với các yêu cầu pháp lý hoặc thay đổi
            trong hoạt động kinh doanh. Mọi cập nhật sẽ được công bố trên trang này kèm theo ngày hiệu lực mới nhất.
            Chúng tôi khuyến khích quý khách kiểm tra định kỳ để nắm bắt những thay đổi.
          </p>
        </section>

        <section className="mb-4">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 pb-2 border-b border-gray-200">
            7. Thông Tin Liên Hệ
          </h2>
          <p className="mb-4 text-gray-700">
            Nếu quý khách có bất kỳ thắc mắc hoặc đề xuất nào liên quan đến Chính Sách Bảo Mật, vui lòng liên hệ với chúng tôi qua:
          </p>

          <ContactButtons />
        </section>
      </div>
    </div>
  );
}