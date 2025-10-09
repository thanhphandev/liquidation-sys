import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "quill/dist/quill.snow.css";
import { cn } from "@/lib/utils";
import AppProvider from "./app-provider";
import { Suspense } from "react";
import Loading from "@/components/widgets/loading";
import ReactQueryProvider from '@/components/react-query/react-query-provider'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: "Thanh Lý Long Xuyên | Mua Bán Hàng Thanh Lý Uy Tín, Giá Rẻ",
    template: "%s | Thanh Lý Long Xuyên",
  },
  description:
    "Mua bán hàng thanh lý Long Xuyên: nội thất, điện máy, đồ gia dụng chất lượng cao, giá rẻ. Hàng hóa được cập nhật liên tục mỗi ngày. Dịch vụ thanh lý trọn gói uy tín, hỗ trợ tận nơi!",
  keywords: [
    "thanh lý Long Xuyên",
    "hàng thanh lý giá rẻ",
    "mua bán đồ thanh lý",
    "thanh lý trọn gói Long Xuyên",
    "thanh lý nội thất Long Xuyên",
    "hàng cũ Long Xuyên",
    "đồ điện máy thanh lý",
    "dịch vụ thanh lý Long Xuyên",
    "mua bán đồ cũ Long Xuyên",
    "thanh lý quán ăn, nhà hàng",
  ],
  openGraph: {
    title: "Thanh Lý Long Xuyên | Mua Bán Hàng Thanh Lý Chất Lượng Giá Rẻ",
    description:
      "Mua bán hàng thanh lý Long Xuyên: nội thất, điện máy, đồ gia dụng chất lượng cao, giá rẻ. Hàng hóa được cập nhật liên tục mỗi ngày. Dịch vụ thanh lý trọn gói uy tín, hỗ trợ tận nơi!",
    url: "https://thanhlylongxuyen.com",
    type: "website",
    images: [
      {
        url: "/banner.png",
        width: 1200,
        height: 630,
        alt: "Thanh Lý Long Xuyên | Mua Bán Hàng Thanh Lý Chất Lượng",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@thanhlylongxuyen",
    title: "Thanh Lý Long Xuyên | Mua Bán Hàng Thanh Lý Giá Rẻ",
    description:
      "Mua bán hàng thanh lý Long Xuyên: nội thất, điện máy, đồ gia dụng chất lượng cao, giá rẻ. Hàng hóa được cập nhật liên tục mỗi ngày. Dịch vụ thanh lý trọn gói uy tín, hỗ trợ tận nơi!",
    images: ["/banner.png"],
  }
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <meta name="apple-mobile-web-app-title" content="Thanh Lý Long Xuyên" />
      </head>
      <body
        className={cn(`antialiased`, geistSans.variable, geistMono.variable)} suppressHydrationWarning
      >
        <Suspense fallback={<Loading />}>
          <ReactQueryProvider>
            <AppProvider>
              {children}
            </AppProvider>
          </ReactQueryProvider>
        </Suspense>
      </body>
    </html>
  );
}
