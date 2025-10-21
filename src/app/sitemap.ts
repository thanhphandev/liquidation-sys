import { getAllParentCategories } from "@/actions/categories.action";
import { getAllProducts } from "@/actions/products.action";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://thanhlylongxuyen.com";

  // Static routes
  const staticRoutes = [
    "",
    "/gioi-thieu",
    "/chinh-sach-bao-mat",
    "/dieu-khoan-dich-vu",
    "/dieu-khoan-su-dung",
    "/cau-hoi-thuong-gap",
    "/thanh-ly-san-pham",
    "/thanh-ly-tron-goi",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const products = await getAllProducts();
  const categories = await getAllParentCategories();

  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified: new Date(product.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  // Category URLs
  const categoryRoutes = categories.flatMap((category) => {
    const mainCategory = {
      url: `${baseUrl}/category/${category.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    };

    const subcategoryRoutes = category.subcategories?.map((sub) => ({
      url: `${baseUrl}/category/${category.slug}/${sub.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })) || []; // <--- default to []

    return [mainCategory, ...subcategoryRoutes];
  });


  return [...staticRoutes, ...productRoutes, ...categoryRoutes];
}
