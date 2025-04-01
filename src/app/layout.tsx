import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import AppProvider from "./app-provider";
import { Suspense } from "react";
import Loading from "@/components/widgets/loading";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Mua Bán Đồ Thanh Lý Long Xuyên | Nội Thất, Điện Máy, Quần Áo Giá Rẻ",
    template: "%s | Thanh Lý Long Xuyên",
  },
  description: "Mua bán đồ thanh lý Long Xuyên – Nội thất, điện máy, đồ gia dụng giá tốt. Giao hàng nhanh, hỗ trợ tận tình. Xem ngay các sản phẩm ưu đãi!",
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "%s | Nội Thất, Điện Máy Giá Rẻ",
    description: "Mua bán đồ thanh lý Long Xuyên – Nội thất, điện máy, đồ gia dụng giá tốt. Giao hàng nhanh, hỗ trợ tận tình. Xem ngay các sản phẩm ưu đãi!",
    url: "https://thanhlylongxuyen.com",
    siteName: "Mua Bán Đồ Thanh Lý",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mua Bán Đồ Thanh Lý Long Xuyên",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mua Bán Đồ Thanh Lý Long Xuyên | Nội Thất, Điện Máy Giá Rẻ",
    description: "Mua bán đồ thanh lý Long Xuyên – Nội thất, điện máy, đồ gia dụng giá tốt. Giao hàng nhanh, hỗ trợ tận tình. Xem ngay các sản phẩm ưu đãi!",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://thanhlylongxuyen.com",
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={cn(`antialiased`, geistSans.variable, geistMono.variable)}
      >
        <Suspense fallback={<Loading />}>
          <AppProvider>
            {children}
          </AppProvider>
        </Suspense>
      </body>
    </html>
  );
}
