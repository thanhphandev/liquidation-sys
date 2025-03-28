import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import AppProvider from "./app-provider";
import { Suspense } from "react";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mua Bán Đồ Thanh Lý Tại Long Xuyên – Giá Tốt, Uy Tín",
  description: "Chuyên mua bán đồ thanh lý tại Long Xuyên – Nội thất, điện máy, đồ gia dụng, văn phòng. Hàng chất lượng, giá rẻ, giao nhanh, hỗ trợ tư vấn tận tình.",
  icons: {
    icon: "/logo.png",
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
        <Suspense fallback={<div>Loading...</div>}>
          <AppProvider>
            {children}
          </AppProvider>
        </Suspense>
      </body>
    </html>
  );
}
