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
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Mua Bán Đồ Thanh Lý Long Xuyên | Nội Thất, Điện Máy, Quần Áo Giá Rẻ",
    template: "%s | Thanh Lý Long Xuyên",
  },
  description: "Chuyên mua bán đồ thanh lý Long Xuyên - Nội thất, điện máy, quần áo secondhand chất lượng. Cập nhật sản phẩm mỗi ngày, giá tốt, giao nhanh!",
  keywords: [
    "mua bán đồ thanh lý Long Xuyên",
    "đồ cũ giá rẻ Long Xuyên",
    "thanh lý nội thất Long Xuyên",
    "mua đồ cũ Long Xuyên",
    "đồ điện máy thanh lý",
    "quần áo secondhand giá rẻ",
    "chợ đồ cũ Long Xuyên",
    "thanh lý bàn ghế, tủ kệ",
    "mua bán đồ gia dụng cũ",
    "thanh lý máy giặt, tủ lạnh",
  ],
  openGraph: {
    title: "Mua Bán Đồ Thanh Lý Long Xuyên | Nội Thất, Điện Máy, Quần Áo Secondhand",
    description: "Chuyên mua bán đồ thanh lý Long Xuyên - Nội thất, điện máy, quần áo secondhand chất lượng. Cập nhật sản phẩm mỗi ngày, giá tốt, giao nhanh!",
    url: "https://thanhlylongxuyen.com",
    type: "website",
    images: [
      {
        url: "/banner.png",
        width: 1200,
        height: 630,
        alt: "Mua Bán Đồ Thanh Lý Long Xuyên | Nội Thất, Điện Máy, Quần Áo Secondhand",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@thanhlylongxuyen",
    title: "Thanh Lý Long Xuyên | Mua Bán Đồ Cũ Giá Rẻ",
    description: "Chuyên mua bán đồ thanh lý Long Xuyên - Nội thất, điện máy, quần áo secondhand chất lượng. Cập nhật sản phẩm mới mỗi ngày, giá tốt, giao nhanh!",
    images: ["/banner.png"],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  }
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
