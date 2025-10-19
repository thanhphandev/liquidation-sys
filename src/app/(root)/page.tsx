import { getAllParentCategories } from '@/actions/categories.action';
import { getPriorityProducts, getProductsByCategory } from '@/actions/products.action';
import Banner from '@/components/layout/root/banner'
import Link from 'next/link'
import CategoryProductList from '@/components/products/category-product-list';
import { ArrowRight, Package } from 'lucide-react';
import PriorityProductsSlider from '@/components/products/product-form/priority-products-slide';
import type { Metadata } from 'next'

export const revalidate = 30

export const metadata: Metadata = {
  title: 'Mua Đồ Thanh Lý Giá Rẻ | Hàng Chất Lượng Cao - Uy Tín',
  description: 'Mua đồ thanh lý giá rẻ, hàng chất lượng cao, đa dạng từ điện tử, nội thất đến thời trang. Thanh lý hàng tồn kho, giá tốt nhất, uy tín, giao nhanh!',
  keywords: 'đồ thanh lý, thanh lý giá rẻ, mua đồ thanh lý, bán đồ thanh lý, đồ cũ giá rẻ, thanh lý hàng tồn kho, đồ thanh lý chất lượng cao, đồ cũ giá tốt, hàng thanh lý, mua hàng thanh lý, bán hàng thanh lý',
  openGraph: {
    title: 'Mua Đồ Thanh Lý Giá Rẻ | Hàng Chất Lượng Cao - Uy Tín',
    description: 'Chuyên cung cấp đồ thanh lý giá rẻ, hàng chất lượng cao đã qua sử dụng. Đa dạng sản phẩm, giá tốt nhất thị trường.',
    url: 'https://thanhlylongxuyen.com',
    siteName: 'Thanh Lý Long Xuyên',
    images: [
      {
        url: '/banner.png',
        width: 1200,
        height: 630,
        alt: 'Mua Đồ Thanh Lý Giá Rẻ',
      }
    ],
    type: 'website',
    locale: 'vi_VN',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@thanhlylongxuyen',
    title: 'Mua Đồ Thanh Lý Giá Rẻ | Hàng Chất Lượng Cao - Uy Tín',
    description: 'Mua đồ thanh lý giá rẻ, hàng chất lượng cao đã qua sử dụng. Giá tốt, uy tín, giao nhanh!',
    images: ['/banner.png'],
  },
}

export default async function Home() {
  const priorityProducts = await getPriorityProducts();
  const categories = await getAllParentCategories();

  // Xử lý an toàn hơn
  const categoryData = await Promise.all(
    categories.map(async category => {
      const { products, total } = await getProductsByCategory(category.slug || "", 1, 6);
      return { category, products, total };
    })
  );

  return (
    <div className="min-h-screen">
      <Banner />

      {priorityProducts.length > 0 && (
        <PriorityProductsSlider products={priorityProducts} />
      )}

      {/* Categories Products Sections */}
      {categoryData.map(({ category, products, total }) => (
        products.length > 0 ? (
          <section key={category._id} className="space-y-6 p-3">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold">{category.name}</h2>
              <Link href={`/category/${category.slug}`} className="flex items-center text-primary hover:text-primary-dark">
                <span className="font-bold">Xem tất cả</span>
                <ArrowRight className="ml-2" size={16} />
              </Link>
            </div>
            <CategoryProductList
              categorySlug={category.slug || ""}
              initialProducts={products}
              total={total}
            />
          </section>
        ) : null
      ))}

      {/* No Categories with Products */}
      {categoryData.every(({ products }) => products.length === 0) && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl scale-125"></div>
            <div className="relative bg-white dark:bg-gray-900 p-6 rounded-full shadow-md">
              <Package size={72} className="text-primary" />
            </div>
          </div>

          <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-3">
            Không có sản phẩm nào
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-md">
            Chúng tôi hiện chưa có sản phẩm trong các danh mục này.
            Vui lòng quay lại sau hoặc khám phá các danh mục khác.
          </p>
        </div>
      )}
    </div>
  );
}