// import { getAllCategories } from '@/actions/categories.action';
import { getPriorityProducts } from '@/actions/products.action';
import Banner from '@/components/layout/root/banner'
// import ProductCard from '@/components/products/product-card';
// import imageUrlOrDefault from '@/helpers/imageUrlOrDeafault';
import ProductGrid from '@/components/products/product-grid';
// import { ArrowRight } from 'lucide-react';
// import Link from 'next/link'

export default async function Home() {
  const newProducts = await getPriorityProducts();
  // const popularCategories = await getAllCategories();

  return (
    <div className="min-h-screen">
      <Banner />
      <section className="py-12 md:py-16 px-3">
        <div className="container">
          <ProductGrid products={newProducts} title="Sản Phẩm Mới" viewAllLink="/product/new" viewAllText="Xem tất cả" />
        </div>
      </section>

      <section className="py-10 md:py-16 p-3">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Danh Mục Phổ Biến</h2>

          {/* <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {popularCategories.length > 0 && popularCategories.map(category => (
              <Link
                key={category._id}
                href={`/category/${category.slug}`}
                className="group relative overflow-hidden rounded-lg aspect-square"
              >
                <img
                  src={imageUrlOrDefault(category.image_url)}
                  alt={category.name}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div> */}
        </div>
      </section>

    </div>
  );
}
