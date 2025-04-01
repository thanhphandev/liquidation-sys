import { ContactButtons } from "@/components/business-info/contact-link";
import { Metadata } from "next";
import Link from "next/link";

export const revalidate = 86400

export const metadata: Metadata = {
  title: "Điều Khoản Sử Dụng",
  description: "Quy định và điều khoản khi sử dụng dịch vụ của Thanh Lý Long Xuyên",
};

export default function TermsOfUsePage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6 text-center">Điều Khoản Sử Dụng</h1>
      
      <div className="prose max-w-none">
        <p className="mb-4">
          <em>Cập nhật lần cuối: 2/4/2024</em>
        </p>
        
        <p className="mb-4">
          Chào mừng bạn đến với website Thanh Lý Long Xuyên. Khi truy cập và sử dụng website của chúng tôi, 
          bạn đồng ý tuân theo những điều khoản sử dụng được quy định dưới đây. Vui lòng đọc kỹ trước khi tiếp tục.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">1. Quy Định Chung</h2>
        <ul className="list-disc pl-6 mb-6">
          <li className="mb-2">{`Website Thanh Lý Long Xuyên (sau đây gọi tắt là "website") là website thương mại điện tử chuyên kinh doanh các sản phẩm điện tử, công nghệ, nội thất gia đình đã qua sử dụng.`}</li>
          <li className="mb-2">Người sử dụng phải đảm bảo tuổi từ đủ 18 trở lên hoặc được sự đồng ý và giám sát của người giám hộ hợp pháp khi sử dụng dịch vụ của chúng tôi.</li>
          <li className="mb-2">Khi sử dụng Website, bạn cam kết không thực hiện bất kỳ hành vi nào vi phạm pháp luật Việt Nam và các quy định của Website.</li>
          <li className="mb-2">Chúng tôi có quyền thay đổi, cập nhật nội dung các điều khoản này mà không cần thông báo trước. Những thay đổi có hiệu lực ngay khi được đăng tải lên Website.</li>
        </ul>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">2. Quyền Sở Hữu Trí Tuệ</h2>
        <ul className="list-disc pl-6 mb-6">
          <li className="mb-2">Mọi nội dung trên Website bao gồm nhưng không giới hạn ở: văn bản, hình ảnh, logo, thiết kế, bố cục, mã nguồn... đều thuộc quyền sở hữu của Thanh Lý Long Xuyên hoặc đối tác cung cấp hợp pháp.</li>
          <li className="mb-2">Nghiêm cấm mọi hành vi sao chép, sử dụng, phân phối lại các nội dung từ Website khi chưa được sự cho phép bằng văn bản.</li>
          <li className="mb-2">Việc sử dụng bất kỳ nội dung nào từ Website cho mục đích thương mại mà không có sự đồng ý bằng văn bản của chúng tôi đều bị coi là vi phạm bản quyền.</li>
        </ul>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">3. Tài Khoản Người Dùng</h2>
        <ul className="list-disc pl-6 mb-6">
          <li className="mb-2">Khi tạo tài khoản trên Website, bạn phải cung cấp thông tin chính xác, đầy đủ và cập nhật.</li>
          <li className="mb-2">Bạn chịu trách nhiệm bảo mật thông tin tài khoản của mình, bao gồm tên đăng nhập và mật khẩu.</li>
          <li className="mb-2">Mọi hoạt động diễn ra dưới tài khoản của bạn đều thuộc trách nhiệm của bạn, kể cả khi tài khoản bị người khác sử dụng mà không được phép.</li>
          <li className="mb-2">Chúng tôi có quyền khóa hoặc xóa tài khoản của bạn nếu phát hiện bạn vi phạm các điều khoản sử dụng hoặc có hành vi gian lận.</li>
        </ul>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">4. Sản Phẩm và Giao Dịch</h2>
        <ul className="list-disc pl-6 mb-6">
          <li className="mb-2">Chúng tôi cố gắng mô tả chính xác nhất thông tin về sản phẩm, tuy nhiên không đảm bảo mô tả là hoàn toàn chính xác, đầy đủ hoặc không có sai sót.</li>
          <li className="mb-2">Hình ảnh sản phẩm được đăng tải trên Website có thể khác với sản phẩm thực tế do điều kiện ánh sáng, màn hình hiển thị hoặc các yếu tố khách quan khác.</li>
          <li className="mb-2">Giá cả sản phẩm có thể thay đổi mà không cần thông báo trước. Giá có hiệu lực là giá tại thời điểm đơn hàng được xác nhận.</li>
          <li className="mb-2">Chúng tôi có quyền từ chối hoặc hủy đơn hàng vì bất kỳ lý do gì, bao gồm nhưng không giới hạn: sản phẩm hết hàng, thông tin sản phẩm không chính xác, hoặc phát hiện gian lận trong giao dịch.</li>
        </ul>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">5. Trách Nhiệm Người Dùng</h2>
        <ul className="list-disc pl-6 mb-6">
          <li className="mb-2">Không được sử dụng Website cho bất kỳ mục đích bất hợp pháp hoặc bị cấm bởi các điều khoản này.</li>
          <li className="mb-2">Không được can thiệp hoặc phá hoại hệ thống bảo mật của Website.</li>
          <li className="mb-2">Không được sử dụng bất kỳ phương tiện tự động nào để truy cập, thu thập dữ liệu từ Website.</li>
          <li className="mb-2">Không được gửi spam, virus, malware hoặc bất kỳ mã độc hại nào thông qua Website.</li>
          <li className="mb-2">Bạn đồng ý bồi thường cho chúng tôi đối với mọi tổn thất, chi phí, hoặc trách nhiệm pháp lý phát sinh từ việc vi phạm các điều khoản này của bạn.</li>
        </ul>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">6. Giới Hạn Trách Nhiệm</h2>
        <ul className="list-disc pl-6 mb-6">
          <li className="mb-2">{`Chúng tôi cung cấp Website và dịch vụ "nguyên trạng" và "như có sẵn" mà không có bất kỳ bảo đảm nào.`}</li>
          <li className="mb-2">Chúng tôi không chịu trách nhiệm về bất kỳ thiệt hại trực tiếp, gián tiếp, ngẫu nhiên, đặc biệt hoặc do hậu quả nào phát sinh từ việc sử dụng hoặc không thể sử dụng Website và dịch vụ của chúng tôi.</li>
          <li className="mb-2">Chúng tôi không đảm bảo rằng Website sẽ luôn khả dụng, không bị gián đoạn, kịp thời, an toàn, không có lỗi hoặc virus.</li>
        </ul>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">7. Bảo Mật Thông Tin</h2>
        <p className="mb-4">
          Việc thu thập và sử dụng thông tin cá nhân của bạn được tuân theo Chính Sách Bảo Mật của chúng tôi, bạn có thể tham khảo tại <Link href="/chinh-sach-bao-mat" className="text-blue-600 hover:underline">đây</Link>.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">8. Liên Kết Đến Website Khác</h2>
        <p className="mb-4">
          Website có thể chứa các liên kết đến website của bên thứ ba. Chúng tôi không kiểm soát và không chịu trách nhiệm về nội dung, chính sách bảo mật hoặc thực tiễn của bất kỳ website nào của bên thứ ba. Bạn nên đọc chính sách bảo mật và điều khoản sử dụng của các website đó.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">9. Luật Áp Dụng và Giải Quyết Tranh Chấp</h2>
        <ul className="list-disc pl-6 mb-6">
          <li className="mb-2">Các điều khoản sử dụng này được điều chỉnh bởi và hiểu theo pháp luật Việt Nam.</li>
          <li className="mb-2">Mọi tranh chấp phát sinh liên quan đến việc sử dụng Website sẽ được giải quyết thông qua thương lượng, hòa giải. Trong trường hợp không thể giải quyết thông qua thương lượng, tranh chấp sẽ được đưa ra giải quyết tại Tòa án có thẩm quyền của Việt Nam.</li>
        </ul>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">10. Liên Hệ</h2>
        <p className="mb-4">
          Nếu bạn có bất kỳ câu hỏi nào liên quan đến các Điều Khoản Sử Dụng này, vui lòng liên hệ với chúng tôi qua:
        </p>
        <ContactButtons />
        
        <div className="mt-8 p-4 border-t border-gray-200">
          <p className="italic text-gray-600">
            Bằng việc tiếp tục sử dụng Website của chúng tôi, bạn xác nhận rằng bạn đã đọc, hiểu và đồng ý với tất cả các điều khoản và điều kiện nêu trên.
          </p>
        </div>
      </div>
    </div>
  );
}
