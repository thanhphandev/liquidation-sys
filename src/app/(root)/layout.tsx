import { getAllParentCategories } from '@/actions/categories.action'
import Footer from '@/components/layout/root/footer'
import Header from '@/components/layout/root/header'
import FloatingActions from '@/components/layout/root/liquidation-button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Mua Bán Đồ Thanh Lý Long Xuyên - Nội Thất, Điện Máy, Quần Áo Giá Rẻ',
    template: '%s | Thanh Lý Long Xuyên Giá Rẻ',
  },
  description: 'Mua bán đồ thanh lý Long Xuyên giá rẻ - Nội thất, điện máy, quần áo secondhand chất lượng. Cập nhật sản phẩm mới mỗi ngày, giá tốt, giao nhanh! Khám phá ngay!',
  keywords: [
    'mua bán đồ thanh lý Long Xuyên',
    'đồ cũ giá rẻ Long Xuyên',
    'thanh lý nội thất Long Xuyên',
    'mua đồ cũ Long Xuyên',
    'đồ điện máy thanh lý',
    'quần áo secondhand giá rẻ',
    'chợ đồ cũ Long Xuyên',
    'thanh lý bàn ghế, tủ kệ',
    'mua bán đồ gia dụng cũ',
    'thanh lý máy giặt, tủ lạnh',
  ],
  openGraph: {
    title: 'Mua Bán Đồ Thanh Lý Long Xuyên | Nội Thất, Điện Máy, Quần Áo Secondhand',
    description: 'Mua bán đồ thanh lý Long Xuyên giá rẻ - Nội thất, điện máy, quần áo secondhand chất lượng. Cập nhật sản phẩm mới mỗi ngày, giá tốt, giao nhanh! Khám phá ngay!',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Mua Bán Đồ Thanh Lý Long Xuyên | Nội Thất, Điện Máy, Quần Áo Secondhand',
      }
    ],
  }
}

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const result = await getAllParentCategories();
  return (
    <div>
      <FloatingActions />
      <Header categories={result || []} />
      {children}
      <Footer />
    </div>
  )
}

export default Layout
