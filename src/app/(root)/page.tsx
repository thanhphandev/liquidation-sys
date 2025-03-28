import { getAllParentCategories } from '@/actions/categories.action';
import { getPriorityProducts, getProductsByCategory } from '@/actions/products.action';
import Banner from '@/components/layout/root/banner'
import FloatingActions from '@/components/layout/root/liquidation-button'
import Link from 'next/link'
import CategoryProductList from '@/components/products/category-product-list';
import { ArrowRight } from 'lucide-react';
import ProductCard from '@/components/products/product-card';
// import imageUrlOrDefault from '@/helpers/imageUrlOrDeafault';


export const revalidate = 30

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
      <FloatingActions />
      <Banner />
      {priorityProducts.length > 0 && <section className="mt-6 p-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">Sản phẩm mới</h2>
          <Link href={`/category/new`} className="flex items-center text-primary hover:text-primary-dark">
            <span className="font-bold">Xem tất cả</span>
            <ArrowRight className="ml-2" size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {priorityProducts.map(product => (
            product.quantity > 0 && <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>}

      {categoryData.map(({ category, products, total }) => (
        products.length > 0 && <section key={category._id} className="space-y-6 p-3">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">{category.name}</h2>
            <Link href={`/category/${category.slug}`} className="flex items-center text-primary hover:text-primary-dark">
              <span className="font-bold">Xem tất cả</span>
              <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>
          <CategoryProductList
            categorySlug={category.slug ? category.slug : ""}
            initialProducts={products}
            total={total}
          />
        </section>
      ))}

    </div>
  );
}
