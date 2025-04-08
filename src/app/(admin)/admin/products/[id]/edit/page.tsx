"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams, notFound } from "next/navigation";
import { getProductById } from "@/actions/products.action";
import ProductForm from "@/components/products/product-form/product-form";
import type { ProductType } from "@/models/product.model";
import Loading from "@/components/widgets/loading";

const Page = () => {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<ProductType>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetcher = async () => {
      const data = await getProductById(id as string);

      if (!data) {
        notFound()
      } else {
        setProduct(data);
      }
      setLoading(false);
    };

    fetcher();
  }, [id, router]);

  if (loading) return <Loading />;

  return (
    <div>
      {product ? <ProductForm initialData={product} productId={product._id} /> : <div>Không tìm thấy sản phẩm</div>}
    </div>
  );
};

export default Page;
