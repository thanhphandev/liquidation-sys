import { getAllParentCategories } from '@/actions/categories.action';
import { getPriorityProducts, getProductsByCategory } from '@/actions/products.action';
import Banner from '@/components/layout/root/banner'
import Link from 'next/link'
import CategoryProductList from '@/components/products/category-product-list';
import { ArrowRight, Package } from 'lucide-react';
import PriorityProductsSlider from '@/components/products/product-form/priority-products-slide';
import type { Metadata } from 'next';

export const revalidate = 30

export const metadata: Metadata = {
  title: 'Trang chủ',
  description: 'Mua bán đồ thanh lý Long Xuyên | Nội thất, điện máy, quần áo giá rẻ',
  keywords: [
    'thanh lý đồ nội thất',
    'thanh lý đồ điện máy',
    'thanh lý quần áo',
    'mua bán đồ thanh lý',
    'thanh lý đồ cũ',
    'đồ thanh lý giá rẻ',
  ],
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
        <div className="flex flex-col items-center justify-center p-10 text-center">
          <Package size={64} className="text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold text-gray-600 mb-2">Chưa có sản phẩm</h2>
          <p className="text-gray-500">Hiện tại không có sản phẩm trong bất kỳ danh mục nào</p>
        </div>
      )}
    </div>
  );
}