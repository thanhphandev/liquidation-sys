'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import React, { useMemo } from 'react'
import Image from 'next/image'
import { useSettingsStore } from '@/stores/settings-store'
import formatPhoneNumber from '@/helpers/formatPhoneNumber'

const currentYear = new Date().getFullYear()

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <li>
    <Link
      href={href}
      className="text-slate-300 hover:text-white transition-colors inline-block py-1 text-sm"
    >
      {children}
    </Link>
  </li>
)

const Footer = () => {
  const { settings } = useSettingsStore()
  const contactEmail = useMemo(() => settings?.contactEmail || 'phuquysvmt@gmail.com', [settings])
  const contactPhone = useMemo(() => settings?.contactPhone || '0974059437', [settings])
  const facebookLink = useMemo(() => settings?.facebookLink || '', [settings])
  const zaloLink = useMemo(() => settings?.zaloLink || 'https://zalo.me/0974059437', [settings])

  return (
    <footer className="bg-slate-900 text-slate-200 border-t border-slate-800 mt-12">
      <div className="max-w-7xl mx-auto pt-12 pb-8 px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Column 1: About */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white border-b border-slate-700/80 pb-2.5">
              Thanh Lý Long Xuyên
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Nơi mang đến cơ hội thứ hai cho những món đồ chất lượng và giúp bạn tìm thấy những sản phẩm tốt với mức giá hợp lý nhất.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {facebookLink && (
                <Link
                  href={`${facebookLink}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center size-10"
                  aria-label="Facebook"
                >
                  <Image src="/facebook.png" alt="Facebook" width={28} height={28} className="size-6 object-contain" />
                </Link>
              )}
              {zaloLink && (
                <Link
                  href={`${zaloLink}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center size-10"
                  aria-label="Zalo"
                >
                  <Image src="/zalo.svg" alt="Zalo" width={28} height={28} className="size-6 object-contain" />
                </Link>
              )}
            </div>
          </div>

          {/* Column 2: Links */}
          <div>
            <h3 className="text-lg font-bold text-white border-b border-slate-700/80 pb-2.5 mb-3">
              Thông Tin
            </h3>
            <ul className="space-y-1">
              <FooterLink href="/gioi-thieu">Về Chúng Tôi</FooterLink>
              <FooterLink href="/cau-hoi-thuong-gap">Câu Hỏi Thường Gặp</FooterLink>
              <FooterLink href="/thanh-ly-san-pham">Thanh Lý Sản Phẩm</FooterLink>
              <FooterLink href="/thanh-ly-tron-goi">Thanh Lý Trọn Gói</FooterLink>
            </ul>
          </div>

          {/* Column 3: Policies */}
          <div>
            <h3 className="text-lg font-bold text-white border-b border-slate-700/80 pb-2.5 mb-3">
              Chính Sách
            </h3>
            <ul className="space-y-1">
              <FooterLink href="/dieu-khoan-su-dung">Điều Khoản Sử Dụng</FooterLink>
              <FooterLink href="/chinh-sach-bao-mat">Chính Sách Bảo Mật</FooterLink>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white border-b border-slate-700/80 pb-2.5 mb-3">
              Liên Hệ
            </h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin size={17} className="mt-0.5 text-amber-400 shrink-0" />
                <span className="text-sm leading-relaxed">
                  25 Cường Để, P.Mỹ Khánh, TP.Long Xuyên, An Giang
                </span>
              </li>
              {contactPhone && (
                <li className="flex items-center gap-2.5">
                  <Phone size={17} className="text-amber-400 shrink-0" />
                  <Link
                    href={`tel:${contactPhone}`}
                    className="text-sm font-medium hover:text-white transition-colors"
                  >
                    {formatPhoneNumber(contactPhone)}
                  </Link>
                </li>
              )}
              <li className="flex items-center gap-2.5">
                <Mail size={17} className="text-amber-400 shrink-0" />
                <Link
                  href={`mailto:${contactEmail}`}
                  className="text-sm hover:text-white transition-colors break-all"
                >
                  {contactEmail}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Google Map */}
        <div className="mt-10 rounded-xl overflow-hidden shadow-lg border border-slate-800 h-[240px] sm:h-[260px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3924.3781342796087!2d105.4184329!3d10.391511600000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310a72c5f4d0c587%3A0x58e68a0b10a59937!2zMjUgQ8aw4budbmcgxJDhu4MsIHAuIELDrG5oIEtow6FuaCwgVGjDoG5oIHBo4buRIExvbmcgWHV5w6puLCBBbiBHaWFuZw!5e0!3m2!1sen!2s!4v1743827008230!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps - Thanh Lý Long Xuyên"
          />
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-slate-400 text-xs sm:text-sm">
          <p>&copy; {currentYear} Thanh Lý Long Xuyên - Song Vi Miền Tây. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
