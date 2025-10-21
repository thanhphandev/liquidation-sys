import { getAllParentCategories } from '@/actions/categories.action';
import { getProductsBySubcategory } from "@/actions/products.action";
import ProductFilter from "@/components/products/product-filter";
import Link from "next/link";

export const revalidate = 30;

export async function generateStaticParams() {
    const categories = await getAllParentCategories();

    const staticParams = [];

    for (const category of categories) {
        if (category.subcategories?.length > 0) {
            for (const subcategory of category.subcategories) {
                staticParams.push({
                    category: category.slug,
                    subcategory: subcategory.slug,
                });
            }
        }
    }

    return staticParams;
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; subcategory: string }> }) {
    const paramsData = await params;
    const categorySlug = paramsData.category;
    const subcategorySlug = paramsData.subcategory;

    const { subcategory, category } = await getProductsBySubcategory(subcategorySlug, 1, 1);
    
    return {
        title: `${subcategory} - ${category}`,
        description: `Mua bán thanh lý ${subcategory} thuộc danh mục ${category} giá tốt nhất tại Thanh Lý Long Xuyên.`,
        keywords: [`${subcategory} thanh lý`, `${category} giá rẻ`, `mua bán ${subcategory}`],
        openGraph: {
            title: `${subcategory} - ${category} | Thanh Lý Long Xuyên`,
            description: `Khám phá các sản phẩm ${subcategory} được thanh lý với giá tốt nhất.`,
            url: `/category/${categorySlug}/${subcategorySlug}`,
            siteName: "Thanh Lý Long Xuyên",
            type: "website",
        },
    };
}

const SubcategoryPage = async ({ params }: { params: Promise<{ category: string, subcategory: string }> }) => {
    const paramsData = await params;
    const categorySlug = paramsData.category;
    const subcategorySlug = paramsData.subcategory;
    
    const { products, total, category, subcategory } = await getProductsBySubcategory(subcategorySlug, 1, 30);
    
    return (
        <div className='container py-4'>
            <nav className="p-4 text-sm">
                <ol className="flex items-center space-x-1">
                    <li><Link href="/" className="text-gray-500 font-bold hover:text-primary">Trang chủ</Link></li>
                    <li><span className="text-gray-400 mx-1">/</span></li>
                    <li><Link href={`/category/${categorySlug}`}>{category || 'Danh mục'}</Link></li>
                    <li><span className="text-gray-400 mx-1">/</span></li>
                    <li><Link href={`/category/${categorySlug}/${subcategorySlug}`}>{subcategory}</Link></li>
                </ol>
                <h1 className="text-2xl font-bold my-4">{subcategory}</h1>
            </nav>
            <ProductFilter initialProducts={products} total={total} categorySlug={categorySlug} subcategorySlug={subcategorySlug} />
        </div>
    )
}

export default SubcategoryPage 
