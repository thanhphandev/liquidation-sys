import { getProductBySlug, getAllProducts } from "@/actions/products.action";
import ProductDetails from "@/components/products/product-details";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import React from "react";

export async function generateMetadata({ params }: { params: Promise<{ product: string }> }): Promise<Metadata> {
    const productSlug = (await params).product;
    const product = await getProductBySlug(productSlug);

    if (!product) {
        return {
            title: "Không tìm thấy sản phẩm",
            description: "Sản phẩm mà bạn tìm không tồn tại!",
        };
    }

    const imageUrl = product.media?.[0] || "/default-image.jpg";
    const pageUrl = `/product/${productSlug}`;

    return {
        title: `${product.name} | Thanh Lý Long Xuyên`,
        description: product.description || "Mua sản phẩm chất lượng với giá tốt nhất.",
        keywords: [
            `${product.name} thanh lý`,
            `${product.name} giá rẻ`,
            `mua bán ${product.name}`,
            "thanh lý sản phẩm",
            "sản phẩm giá rẻ",
        ],
        openGraph: {
            title: `${product.name} | Thanh Lý Long Xuyên`,
            description: product.description || "Mua sản phẩm chất lượng với giá tốt nhất.",
            url: pageUrl,
            siteName: "Thanh Lý Long Xuyên",
            images: [{ url: imageUrl }],
            type: "article",
        },
        twitter: {
            card: "summary_large_image",
            title: `${product.name} | Thanh Lý Long Xuyên`,
            description: product.description || "Mua sản phẩm chất lượng với giá tốt nhất.",
            images: [imageUrl],
        },
    };
}


export async function generateStaticParams() {
    const products = await getAllProducts(20);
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
