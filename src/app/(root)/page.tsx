import { getAllParentCategories } from '@/actions/categories.action';
import { getPriorityProducts, getProductsByCategory } from '@/actions/products.action';
import Banner from '@/components/layout/root/banner'
import CategoryProductList from '@/components/products/category-product-list';
import PriorityProductsSlider from '@/components/products/product-form/priority-products-slide';
import { Package } from 'lucide-react';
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

  const categoryData = await Promise.all(
    categories.map(async category => {
      const { products, total } = await getProductsByCategory(category.slug || "", 1, 10);
      return { category, products, total };
    })
  );

  return (
    <div className="pb-6">
      <Banner />

      {priorityProducts.length > 0 && (
        <PriorityProductsSlider products={priorityProducts} />
      )}

      <div className="divide-y divide-slate-200/70">
        {categoryData.map(({ category, products, total }) => (
          products.length > 0 ? (
            <CategoryProductList
              key={category._id}
              category={category}
              initialProducts={products}
              total={total}
            />
          ) : null
        ))}
      </div>

      {categoryData.every(({ products }) => products.length === 0) && (
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center py-24 text-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl scale-125" />
            <div className="relative bg-white p-6 rounded-full shadow-md border border-slate-100">
              <Package size={64} className="text-primary" />
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-3">
            Không có sản phẩm nào
          </h2>
          <p className="text-slate-500 max-w-md text-sm sm:text-base">
            Chúng tôi hiện chưa có sản phẩm trong các danh mục này.
            Vui lòng quay lại sau hoặc khám phá các danh mục khác.
          </p>
        </div>
      )}
    </div>
  );
}
