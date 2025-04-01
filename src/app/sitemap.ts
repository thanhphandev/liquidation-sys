import { MetadataRoute } from "next";

async function fetchProducts() {
  return [
    { slug: "iphone-14-pro-max", updatedAt: "2024-03-28" },
    { slug: "macbook-pro-m2", updatedAt: "2024-03-20" },
  ];
}

async function fetchCategories() {
  return [
    { slug: "dien-thoai", subcategories: ["iphone", "samsung"] },
    { slug: "laptop", subcategories: ["macbook", "asus"] },
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://thanhlylongxuyen.com";

  // Static routes
  const staticRoutes = [
    "",
    "/gioi-thieu",
    "/chinh-sach-bao-mat",
    "/dieu-khoan-dich-vu",
    "/dieu-khoan-su-dung",
    "/cau-hoi-thuong-gap",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Fetch dynamic data
  const products = await fetchProducts();
  const categories = await fetchCategories();

  // Product URLs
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
    
    const subcategoryRoutes = category.subcategories.map((sub) => ({
      url: `${baseUrl}/category/${category.slug}/${sub}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));

    return [mainCategory, ...subcategoryRoutes];
  });

  return [...staticRoutes, ...productRoutes, ...categoryRoutes];
}
