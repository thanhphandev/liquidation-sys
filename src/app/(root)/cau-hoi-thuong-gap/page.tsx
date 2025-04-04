import { Metadata } from "next";
import FAQList from "@/components/business-info/faq";
import { ContactButtons } from "@/components/business-info/contact-link";

export const metadata: Metadata = {
    title: 'Câu hỏi thường gặp khi mua hàng tại Thanh Lý Long Xuyên',
    description: 'Các câu hỏi thường gặp về sản phẩm và dịch vụ của Thanh Lý Long Xuyên.',
    keywords: [
        'thanh lý Long Xuyên',
        'câu hỏi thường gặp',
        'thanh lý nội thất',
        'thanh lý điện máy',
        'dịch vụ thanh lý',
        'hỗ trợ khách hàng',
        'liên hệ với chúng tôi',
    ],
}

export const revalidate = 86400; // 24 hours

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Câu Hỏi Thường Gặp (FAQs)</h1>
      <FAQList />
      <div className="mt-12 bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-medium mb-4 text-center">Không tìm thấy câu trả lời cho thắc mắc của bạn?</h3>
        <p className="text-gray-600 text-center mb-6">
          Liên hệ với chúng tôi qua email hoặc hotline để được hỗ trợ nhanh nhất
        </p>
        <div className="flex justify-center space-x-4">
          <ContactButtons />
        </div>
      </div>
    </div>
  );
}
