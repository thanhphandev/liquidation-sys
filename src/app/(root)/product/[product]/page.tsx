import { getProductBySlug } from "@/actions/products.action";
import ProductDetails from "@/components/products/product-details";
import { notFound } from "next/navigation";
import React from "react";

const Page = async ({ params }: { params: Promise<{ product: string }> }) => {
    const productSlug = (await params)?.product;
    const product = await getProductBySlug(productSlug);
    if (!product) {
        return notFound();
    }
    return (
        <div>
            <ProductDetails product={product} />
        </div>
    )
};

export default Page;
