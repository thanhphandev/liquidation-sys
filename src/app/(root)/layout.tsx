import { getAllParentCategories } from '@/actions/categories.action'
import Footer from '@/components/layout/root/footer'
import Header from '@/components/layout/root/header'
import FloatingActions from '@/components/layout/root/liquidation-button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Mua Bán Đồ Thanh Lý Long Xuyên | Nội Thất, Điện Máy, Quần Áo Giá Rẻ',
    template: '%s | Thanh Lý Long Xuyên',
  },
  description: 'Mua bán đồ thanh lý Long Xuyên | Nội thất, điện máy, quần áo giá rẻ',
  keywords: [
    'thanh lý đồ nội thất',
    'thanh lý đồ điện máy',
    'thanh lý quần áo',
    'mua bán đồ thanh lý',
    'thanh lý đồ cũ',
    'đồ thanh lý giá rẻ',
  ],
  openGraph: {
    title: 'Mua Bán Đồ Thanh Lý Long Xuyên | Nội Thất, Điện Máy, Quần Áo Giá Rẻ',
    description: 'Mua bán đồ thanh lý Long Xuyên | Nội thất, điện máy, quần áo giá rẻ',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Thanh Lý Long Xuyên',
      }
    ],
  },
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
