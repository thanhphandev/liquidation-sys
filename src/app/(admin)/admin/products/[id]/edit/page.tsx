"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams, notFound } from "next/navigation";
import { getProductById } from "@/actions/products.action";
import ProductForm from "@/components/products/product-form/product-form";
import type { ProductType } from "@/models/product.model";

const Page = () => {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<ProductType>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return; // Tránh lỗi nếu `id` chưa có

    const fetcher = async () => {
      const response = await getProductById(id as string);

      if (!response?.success) {
        notFound()
      } else {
        setProduct(response.data);
      }
      setLoading(false);
    };

    fetcher();
  }, [id, router]);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {product ? <ProductForm initialData={product} productId={product._id} /> : <div>Không tìm thấy sản phẩm</div>}
    </div>
  );
};

export default Page;
