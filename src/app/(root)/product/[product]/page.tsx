import { getProductBySlug, getAllProducts } from "@/actions/products.action";
import ProductDetails from "@/components/products/product-details";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import React from "react";

export const revalidate = 30;

export async function generateMetadata({ params }: { params: Promise<{ product: string }> }): Promise<Metadata> {
    const productSlug = (await params).product;
    const product = await getProductBySlug(productSlug);

    if (!product) {
        return {
            title: "Không Tìm Thấy Sản Phẩm - Thanh Lý Long Xuyên",
            description: "Rất tiếc, sản phẩm bạn tìm không tồn tại. Khám phá thêm các sản phẩm thanh lý chất lượng tại Thanh Lý Long Xuyên!",
        };
    }

    const imageUrl = product.media?.[0] || "/default-product-image.png";
    const pageUrl = `https://thanhlylongxuyen.com/product/${productSlug}`;

    return {
        title: `${product.name} - Thanh Lý Long Xuyên Giá Rẻ, Uy Tín`,
        description: `${product.description || "Mua " + product.name + " chất lượng với giá tốt nhất tại Thanh Lý Long Xuyên. Khám phá sản phẩm thanh lý độc đáo, tiết kiệm chi phí!"}`,
        keywords: [
            `${product.name} thanh lý Long Xuyên`,
            `mua ${product.name} giá rẻ`,
            `${product.name} chất lượng`,
            "thanh lý Long Xuyên uy tín",
            "sản phẩm thanh lý giá tốt",
            "mua bán đồ thanh lý Long Xuyên",
        ],
        openGraph: {
            title: `${product.name} - Thanh Lý Long Xuyên`,
            description: product.description || `Mua ${product.name} giá rẻ, chất lượng tại Thanh Lý Long Xuyên - Địa chỉ thanh lý uy tín hàng đầu!`,
            url: pageUrl,
            siteName: "Thanh Lý Long Xuyên",
            images: [
                {
                    url: imageUrl,
                    width: 800,
                    height: 600,
                    alt: `${product.name} tại Thanh Lý Long Xuyên`,
                },
            ],
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: `${product.name} - Thanh Lý Long Xuyên`,
            description: product.description || `Khám phá ${product.name} giá rẻ tại Thanh Lý Long Xuyên!`,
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
