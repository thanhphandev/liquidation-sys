import { getProductBySlug, getAllProducts } from "@/actions/products.action";
import ProductDetails from "@/components/products/product-details";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import React from "react";


export async function generateMetadata({ params }: { params: Promise<{ product: string }> }): Promise<Metadata> {
    const productSlug = (await params).product;
    const product = await getProductBySlug(productSlug);
    if (!product) return {};

    const defaultImage = "/default-image.jpg";
    
    return {
        title: `${product.name} - Thanh Lý Long Xuyên.`,
        description: product.description || "Mua sản phẩm chất lượng với giá tốt nhất.",
        openGraph: {
            title: product.name,
            description: product.description || "Mua sản phẩm chất lượng với giá tốt nhất.",
            images: [{ url: product.media?.[0] || defaultImage }],
            type: "article",
        },
    };
}


export async function generateStaticParams() {
    const products = await getAllProducts(10);
    return products.map((product) => ({ product: product.slug }));
}

const Page = async ({ params }: { params: Promise<{ product: string }> }) => {
    const productSlug = (await params).product;
    const product = await getProductBySlug(productSlug);
    if (!product) {
        return notFound();
    }
    return (
        <div>
            <ProductDetails product={product} />
        </div>
    );
};

export default Page;
