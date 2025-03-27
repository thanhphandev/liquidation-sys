import { getProductsBySubcategory } from "@/actions/products.action";
import ProductFilter from "@/components/products/product-filter";
import Link from "next/link";

export const revalidate = 30

const SubcategoryPage = async ({ params }: { params: Promise<{ category: string, subcategory: string }> }) => {
    const paramsData = await params;
    const categorySlug = paramsData.category;
    const subcategorySlug = paramsData.subcategory;
    
    const { products, total, subcategory, category } = await getProductsBySubcategory(subcategorySlug, 1, 20);
    return (
        <div className='container py-4'>
            <nav className="p-4 text-sm">
                <ol className="flex items-center space-x-1">
                    <li><Link href="/" className="text-gray-500 font-bold hover:text-primary">Trang chủ</Link></li>
                    <li><span className="text-gray-400 mx-1">/</span></li>
                    <li><Link href={`/category/${categorySlug}`}>{category}</Link></li>
                    <li><span className="text-gray-400 mx-1">/</span></li>
                    <li><Link href={`/category/${categorySlug}/${subcategorySlug}`}>{subcategory}</Link></li>
                </ol>
                <h1 className="text-2xl font-bold my-4">{subcategory}</h1>
            </nav>
            <ProductFilter initialProducts={products} total={total} categorySlug={categorySlug} />
        </div>
    )
}

export default SubcategoryPage 
