import ResetPasswordForm from "@/components/auth/reset-password-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Đặt lại mật khẩu",
  description: "Tạo mật khẩu mới cho tài khoản của bạn",
};


const ResetPasswordPage = async({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) => {
  const token = (await searchParams).token;

  if (!token) {
    return (
      <div className="container flex flex-col items-center justify-center min-h-screen py-12">
        <Card className="w-full max-w-md mx-auto shadow-lg">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">Liên kết không hợp lệ</CardTitle>
            <CardDescription className="text-center">
              Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Link href="/auth/forgot-password" className="text-primary hover:underline">
              Yêu cầu liên kết đặt lại mới
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container flex flex-col items-center justify-center min-h-screen py-12">
      <ResetPasswordForm token={token} />
    </div>
  );
}

export default ResetPasswordPage
