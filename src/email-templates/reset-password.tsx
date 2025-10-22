import * as React from 'react';
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
  Tailwind,
} from '@react-email/components';

interface ResetPasswordEmailProps {
    email: string;
    resetUrl: string;
}
const ResetPasswordEmail = ({ email, resetUrl }: ResetPasswordEmailProps) => {

  return (
    <Html lang="vi" dir="ltr">
      <Tailwind>
        <Head />
        <Preview>Đặt lại mật khẩu cho tài khoản Thanh Lý Long Xuyên của bạn</Preview>
        <Body className="bg-gray-100 font-sans py-[40px]">
          <Container className="bg-white rounded-[8px] shadow-lg max-w-[600px] mx-auto p-[40px]">
            {/* Header với Logo */}
            <Section className="text-center mb-[32px]">
              <Img
                src="/logo.png"
                alt="Thanh Lý Long Xuyên Logo"
                className="w-[120px] h-auto object-cover mx-auto mb-[16px]"
              />
              <Heading className="text-[28px] font-bold text-gray-800 m-0">
                Thanh Lý Long Xuyên
              </Heading>
            </Section>

            {/* Nội dung chính */}
            <Section className="mb-[32px]">
              <Heading className="text-[24px] font-bold text-gray-800 mb-[16px]">
                Đặt lại mật khẩu
              </Heading>
              
              <Text className="text-[16px] text-gray-600 mb-[16px] leading-[24px]">
                Chào bạn,
              </Text>
              
              <Text className="text-[16px] text-gray-600 mb-[16px] leading-[24px]">
                Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản <strong>{email}</strong> 
                trên hệ thống Thanh Lý Long Xuyên.
              </Text>

              <Text className="text-[16px] text-gray-600 mb-[24px] leading-[24px]">
                Để đặt lại mật khẩu, vui lòng nhấn vào nút bên dưới:
              </Text>

              {/* Nút Reset Password */}
              <Section className="text-center mb-[24px]">
                <Button
                  href={resetUrl}
                  className="bg-blue-600 text-white px-[32px] py-[12px] rounded-[8px] text-[16px] font-semibold no-underline box-border inline-block"
                >
                  Đặt lại mật khẩu
                </Button>
              </Section>

              <Text className="text-[14px] text-gray-500 mb-[16px] leading-[20px]">
                Hoặc copy và paste đường link sau vào trình duyệt:
              </Text>
              
              <Text className="text-[14px] text-blue-600 mb-[24px] break-all">
                <Link href={resetUrl} className="text-blue-600 underline">
                  {resetUrl}
                </Link>
              </Text>

              <Text className="text-[14px] text-red-600 mb-[16px] leading-[20px]">
                ⚠️ Link này sẽ hết hạn sau 1 giờ.
              </Text>

              <Text className="text-[16px] text-gray-600 mb-[16px] leading-[24px]">
                Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này. 
                Mật khẩu của bạn sẽ không thay đổi.
              </Text>

              <Text className="text-[16px] text-gray-600 mb-[16px] leading-[24px]">
                Trân trọng,<br />
                Đội ngũ Thanh Lý Long Xuyên
              </Text>
            </Section>

            {/* Thông tin bảo mật */}
            <Section className="border-t border-gray-200 pt-[24px] mb-[24px]">
              <Heading className="text-[18px] font-bold text-gray-800 mb-[12px]">
                Lưu ý bảo mật
              </Heading>
              <Text className="text-[14px] text-gray-600 mb-[8px] leading-[20px]">
                • Không chia sẻ link đặt lại mật khẩu với bất kỳ ai
              </Text>
              <Text className="text-[14px] text-gray-600 mb-[8px] leading-[20px]">
                • Sử dụng mật khẩu mạnh với ít nhất 8 ký tự
              </Text>
              <Text className="text-[14px] text-gray-600 mb-[8px] leading-[20px]">
                • Kết hợp chữ hoa, chữ thường, số và ký tự đặc biệt
              </Text>
            </Section>

            {/* Footer */}
            <Section className="border-t border-gray-200 pt-[24px] text-center">
              <Text className="text-[12px] text-gray-500 mb-[8px] m-0">
                Thanh Lý Long Xuyên - Nền tảng thanh lý hàng hóa uy tín
              </Text>
              <Text className="text-[12px] text-gray-500 m-0">
                © 2025 Thanh Lý Long Xuyên. Tất cả quyền được bảo lưu.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default ResetPasswordEmail;