'use client'

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ISignIn } from '@/types';
import { SignInSchema } from '@/lib/validator';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { loginAction } from '@/actions/auth.action';
import { useRouter, useSearchParams } from 'next/navigation';
import { InputPassword } from '../ui/input-password';
import { FcGoogle } from "react-icons/fc";
import { signIn } from '@/lib/auth-client';
import { APIError } from 'better-auth';
import { Spinner } from '../ui/spinner'; // Đảm bảo bạn đã import Spinner

const LoginForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isProviderLoading, setIsProviderLoading] = useState(false);

  const form = useForm<ISignIn>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { isSubmitting } = form.formState;
  const isLoading = isSubmitting || isProviderLoading;

  useEffect(() => {
    const error = searchParams.get('error');
    if (error) {
      let errorMessage = "Đã xảy ra lỗi không xác định";

      if (error === 'signup_disabled') {
        errorMessage = "Đăng ký qua Google hiện không được phép.";
      } else if (error === 'OAuthAccountNotLinked') {
        errorMessage = "Tài khoản Google này chưa được liên kết.";
      } else if(error === 'banned') {
        errorMessage = "Tài khoản của bạn đã bị cấm truy cập! Vui lòng liên hệ quản trị viên.";
      }
      toast.error(errorMessage);
      router.replace('/auth/sign-in', { scroll: false });
    }
  }, [searchParams, router]);

  // [GIỮ NGUYÊN] Logic đăng nhập bằng Email/Password qua Server Action
  const onSubmit = async (values: ISignIn) => {
    try {
      const loadingToast = toast.loading("Đang đăng nhập...");
      const result = await loginAction(values);
      toast.dismiss(loadingToast);

      if (result.success) {
        toast.success("Đăng nhập thành công");
        router.push("/admin/dashboard");
      } else {
        toast.error(result.message);
      }

    } catch (error) {
      toast.dismiss(); // Đảm bảo tắt mọi loading toast nếu có lỗi
      console.error("❌ Failed to login:", error);
      toast.error("Đã xảy ra lỗi! Vui lòng thử lại sau.");
    }
  };

  // [HOÀN THIỆN] Logic đăng nhập Google với đầy đủ loading state
  async function handleGoogleSignIn() {
    setIsProviderLoading(true);
    const loadingToast = toast.loading("Đang chuyển hướng đến Google...");
    try {
      await signIn.social({
        provider: "google",
        callbackURL: "/admin/dashboard",
        errorCallbackURL: "/auth/sign-in",
      });
    } catch (error) {
      toast.dismiss(loadingToast);
      if (error instanceof APIError) {
        console.error("❌ Google sign-in failed:", error.message);
        toast.error(error.message || "Không thể bắt đầu đăng nhập Google.");
      } else {
        toast.error("Đã xảy ra lỗi! Vui lòng thử lại sau.");
      }
      setIsProviderLoading(false); // Chỉ set false khi có lỗi ở client
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">Đăng nhập</CardTitle>
        <CardDescription className="text-center">
          Chọn phương thức đăng nhập để tiếp tục
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* 1. GOOGLE SIGN-IN */}
        <Button
          onClick={handleGoogleSignIn}
          variant="outline"
          className="w-full flex items-center gap-2"
          disabled={isLoading} // Vô hiệu hóa khi đang tải
        >
          {isProviderLoading ? (
            <Spinner />
          ) : (
            <FcGoogle className="h-5 w-5" />
          )}
          Đăng nhập với Google
        </Button>

        {/* 2. VẠCH NGĂN CÁCH */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t"></span>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Hoặc đăng nhập bằng email
            </span>
          </div>
        </div>

        {/* 3. FORM EMAIL/PASSWORD */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input 
                      type="email" 
                      placeholder="example@gmail.com" 
                      {...field} 
                      disabled={isLoading} // Vô hiệu hóa khi đang tải
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mật khẩu</FormLabel>
                  <FormControl>
                    <InputPassword 
                      placeholder="********" 
                      {...field} 
                      disabled={isLoading} // Vô hiệu hóa khi đang tải
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex items-center justify-end">
              <Link 
                href="/auth/forgot-password" 
                className={`text-sm font-medium text-primary hover:underline ${isLoading ? 'pointer-events-none opacity-50' : ''}`}
                tabIndex={isLoading ? -1 : undefined}
              >
                Quên mật khẩu?
              </Link>
            </div>

            <Button 
              disabled={isLoading}
              type="submit" 
              className="w-full"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <Spinner /> Đang xử lý...
                </span>
              ) : "Đăng nhập"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default LoginForm;