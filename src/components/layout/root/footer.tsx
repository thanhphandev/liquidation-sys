import Link from 'next/link'
import { FacebookIcon, Mail, Phone } from 'lucide-react'
import React from 'react'

const Footer = () => {
    return (
        <footer className="bg-[#61504C] text-white p-2">
            <div className="container-custom py-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Thanh Lý Long Xuyên</h3>
                        <p className="text-background-light mb-4">
                            Nơi mang đến cơ hội thứ hai cho những món đồ chất lượng và giúp bạn tìm thấy những món đồ độc đáo với giá hợp lý.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-background-light hover:text-white transition-colors" aria-label="Facebook">
                                <FacebookIcon size={20} />
                            </Link>
                            <Link href="mailto:contact@secondlife.com" className="text-background-light hover:text-white transition-colors" aria-label="Email">
                                <Mail size={20} />
                            </Link>
                            <Link href="tel:+84123456789" className="text-background-light hover:text-white transition-colors" aria-label="Phone">
                                <Phone size={20} />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold mb-4">Thông Tin</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/about" className="text-background-light hover:text-white transition-colors">
                                    Về Chúng Tôi
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-background-light hover:text-white transition-colors">
                                    Liên Hệ
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Chính sách hoạt động</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/terms" className="text-background-light hover:text-white transition-colors">
                                    Điều Khoản Sử Dụng
                                </Link>
                            </li>

                            <li>
                                <Link href="/privacy" className="text-background-light hover:text-white transition-colors">
                                    Chính Sách Bảo Mật
                                </Link>
                            </li>
                            <li>
                                <Link href="/faq" className="text-background-light hover:text-white transition-colors">
                                    Câu Hỏi Thường Gặp
                                </Link>
                            </li>

                        </ul>
                    </div>
                </div>

                <div className="border-t border-background-dark mt-8 pt-8 text-center text-background-light">
                    <p>&copy; {new Date().getFullYear()} Thanh Lý Long Xuyên. Tất cả quyền được bảo lưu.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer