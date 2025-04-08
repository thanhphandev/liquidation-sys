'use client'

import { useQueries } from '@tanstack/react-query';
import { ProductTable } from './product-table'
import Link from 'next/link'
import { getAllProducts } from '@/actions/products.action';
import { getAllParentCategories } from '@/actions/categories.action';
import Loading from '@/components/widgets/loading'

export default function ProductList() {
  const [
    { data: products, isLoading: isLoadingProducts },
    { data: categories, isLoading: isLoadingCategories },
  ] = useQueries({
    queries: [
      { queryKey: ["products"], queryFn: () => getAllProducts(undefined, true) }, // get product include quantity zero
      { queryKey: ["categories"], queryFn: getAllParentCategories },
    ]
  });

  if (isLoadingProducts || isLoadingCategories) {
    return (
      <Loading />
    );
  }

  return (
    <div className="container mx-auto py-5">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Sản Phẩm</h1>
        <Link
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive cursor-pointer bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 h-9 px-4 py-2 has-[>svg]:px-3"
          href="/admin/products/create">
          Thêm Sản Phẩm
        </Link>
      </div>

      <ProductTable data={products || []} categories={categories || []} />
    </div >
  );
}
