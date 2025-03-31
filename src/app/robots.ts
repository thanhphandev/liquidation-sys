import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: ["/admin/", "/admin/*", "/affiliate/", "/affiliate/*", "/api/", "/_next/"] },
    ],
    sitemap: "https://thanhlylongxuyen.com/sitemap.xml",
  };
}
