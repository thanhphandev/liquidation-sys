import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/admin/*",
          "/affiliate/",
          "/affiliate/*",
          "/auth/sign-in",
          "/auth/sign-up",
          "/api/",
          "/_next/",
        ],
        crawlDelay: 10, // Tránh bị crawl quá tải
      },
    ],
    sitemap: `${process.env.NEXT_PUBLIC_APP_URL}/sitemap.xml`,
  };
}
