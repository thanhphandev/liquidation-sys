'use client'

import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import React, { useMemo } from 'react'
import useSettingsStore from '@/stores/settings-store'

const currentYear = new Date().getFullYear();

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <li>
        <Link href={href} className="text-gray-300 hover:text-white transition-colors">
            {children}
        </Link>
    </li>
);

const Footer = () => {
    const { settings } = useSettingsStore();
    const contactEmail = useMemo(() => settings?.contactEmail || 'default@example.com', [settings]);
    const contactPhone = useMemo(() => settings?.contactPhone || '+0000000000', [settings]);

    return (
        <footer className="bg-[#61504C] text-white p-2">
            <div className="container-custom py-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Thanh Lý Long Xuyên</h3>
                        <p className="text-gray-300 mb-4">
                            Nơi mang đến cơ hội thứ hai cho những món đồ chất lượng và giúp bạn tìm thấy những món đồ độc đáo với giá hợp lý.
                        </p>
                        <div className="flex space-x-4">
                            <Link href={`mailto:${contactEmail}`} className="text-gray-300 hover:text-white transition-colors" aria-label="Email">
                                <Mail size={20} />
                            </Link>
                            <Link href={`tel:${contactPhone}`} className="text-gray-300 hover:text-white transition-colors" aria-label="Phone">
                                <Phone size={20} />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold mb-4">Thông Tin</h3>
                        <ul className="space-y-2">
                            <FooterLink href="/about">Về Chúng Tôi</FooterLink>
                            <FooterLink href="/contact">Liên Hệ</FooterLink>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Chính sách hoạt động</h3>
                        <ul className="space-y-2">
                            <FooterLink href="/terms">Điều Khoản Sử Dụng</FooterLink>
                            <FooterLink href="/privacy">Chính Sách Bảo Mật</FooterLink>
                            <FooterLink href="/faq">Câu Hỏi Thường Gặp</FooterLink>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
                    <p>&copy; {currentYear} Thanh Lý Long Xuyên - Song Vi Miền Tây. Tất cả quyền được bảo lưu.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;