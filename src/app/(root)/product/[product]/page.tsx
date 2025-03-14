import React from "react";

const Page = async ({ params }: { params: Promise<{ product: string }> }) => {
    const product = (await params)?.product;
    return <div>Name of product {product}</div>;
};

export default Page;
