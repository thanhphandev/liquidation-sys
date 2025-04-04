import ForgotPasswordForm from "@/components/auth/forgot-password-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quên mật khẩu",
  description: "Đặt lại mật khẩu của bạn",
};

import React from 'react'

const Page = () => {
  return (
    <div className="container flex flex-col items-center justify-center min-h-screen py-12">
      <ForgotPasswordForm />
    </div>
  )
}

export default Page