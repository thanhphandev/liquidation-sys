'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import React, { useMemo } from 'react'
import Image from 'next/image'
import useSettingsStore from '@/stores/settings-store'

const currentYear = new Date().getFullYear();

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <li>
        <Link href={href} className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 mb-2">
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span>{children}</span>
        </Link>
    </li>
);

const Footer = () => {
    const { settings } = useSettingsStore();
    const contactEmail = useMemo(() => settings?.contactEmail || 'phuquysvmt@gmail.com', [settings]);
    const contactPhone = useMemo(() => settings?.contactPhone || '0974059437', [settings]);
    const facebookLink = useMemo(() => settings?.facebookLink || '', [settings]);
    const zaloLink = useMemo(() => settings?.zaloLink || 'https://zalo.me/0974059437', [settings]);

    return (
        <footer className="bg-[#61504C] text-white">
            <div className="container pt-12 pb-6 px-4 sm:px-6">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Column 1: About */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold border-b border-gray-600 pb-2 mb-4">Thanh Lý Long Xuyên</h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Nơi mang đến cơ hội thứ hai cho những món đồ chất lượng và giúp bạn tìm thấy những món đồ độc đáo với giá hợp lý.
                        </p>
                        {zaloLink || facebookLink && <div className="flex items-center space-x-3 pt-4">
                            {facebookLink && <Link
                                href={`${facebookLink}`}
                                className="rounded-full transition-all flex items-center justify-center w-10 h-10"
                                aria-label="Facebook"
                            >
                                <Image src="/facebook.png" alt="Facebook" width={40} height={40} className="w-8 h-8" />
                            </Link>}
                            {zaloLink && <Link
                                href={`${zaloLink}`}
                                className="rounded-full transition-all flex items-center justify-center w-10 h-10"
                                aria-label={"Zalo"}
                            >
                                <Image src="/zalo.svg" alt="Zalo" width={40} height={40} className="w-8 h-8" />
                            </Link>}

                        </div>}
                    </div>

                    {/* Column 2: Links */}
                    <div>
                        <h3 className="text-xl font-semibold border-b border-gray-600 pb-2 mb-4">Thông Tin</h3>
                        <ul className="space-y-1">
                            <FooterLink href="/gioi-thieu">Về Chúng Tôi</FooterLink>
                            <FooterLink href="/cau-hoi-thuong-gap">Câu Hỏi Thường Gặp</FooterLink>
                        </ul>
                    </div>

                    {/* Column 3: Policies */}
                    <div>
                        <h3 className="text-xl font-semibold border-b border-gray-600 pb-2 mb-4">Chính Sách</h3>
                        <ul className="space-y-1">
                            <FooterLink href="/dieu-khoan-su-dung">Điều Khoản Sử Dụng</FooterLink>
                            <FooterLink href="/chinh-sach-bao-mat">Chính Sách Bảo Mật</FooterLink>
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div>
                        <h3 className="text-xl font-semibold border-b border-gray-600 pb-2 mb-4">Liên Hệ</h3>
                        <ul className="space-y-3 text-gray-300">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="mt-1 flex-shrink-0" />
                                <span className="text-sm">25 Cường Để, P.Mỹ Khánh, TP.Long Xuyên, An Giang</span>
                            </li>
                            {contactPhone && <li className="flex items-center gap-3">
                                <Phone size={18} className="flex-shrink-0" />
                                <Link href={`tel:${contactPhone}`} className="text-sm hover:text-white transition-colors">
                                    {contactPhone}
                                </Link>
                            </li>}
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="flex-shrink-0" />
                                <Link href={`mailto:${contactEmail}`} className="text-sm hover:text-white transition-colors">
                                    {contactEmail}
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Google Map */}
                <div className="mt-10 rounded-lg overflow-hidden shadow-lg h-[300px] sm:h-[250px]">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3924.3781342796087!2d105.4184329!3d10.391511600000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310a72c5f4d0c587%3A0x58e68a0b10a59937!2zMjUgQ8aw4budbmcgxJDhu4MsIHAuIELDrG5oIEtow6FuaCwgVGjDoG5oIHBo4buRIExvbmcgWHV5w6puLCBBbiBHaWFuZw!5e0!3m2!1sen!2s!4v1743827008230!5m2!1sen!2s"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Maps - Thanh Lý Long Xuyên">
                    </iframe>

                </div>

                {/* Copyright */}
                <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
                    <p>&copy; {currentYear} Thanh Lý Long Xuyên - Song Vi Miền Tây. Tất cả quyền được bảo lưu.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;