'use client'

import React from 'react';
import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod';
import { ISignUp } from '@/types';
import { SignUpSchema } from '@/lib/validator';
import { signUpAction } from '@/actions/auth.action';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { InputPassword } from '../ui/input-password';
import Link from 'next/link';
import { Spinner } from '../ui/spinner';


const SignUpForm = () => {
  const router = useRouter();
  const form = useForm<ISignUp>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      name: "",
      otp: "",
    },
  });

  const onSubmit = async (values: ISignUp) => {
    try {
      const result = await signUpAction(values);
      if (result.success) {
        toast.success("Đăng ký tài khoản thành công");
        router.push("/auth/sign-in");
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      // Thêm console.error để debug
      console.error("Lỗi đăng ký:", error);
      toast.error("Đã xảy ra lỗi không mong muốn");
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">Đăng ký tài khoản nội bộ</CardTitle>
        <CardDescription className="text-center">
          Nhập thông tin của bạn để tạo tài khoản mới
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            
            {/* --- Nhóm 1: Thông tin cá nhân --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Họ và tên</FormLabel>
                    <FormControl>
                      <Input placeholder="Nguyễn Văn A" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="example@gmail.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Số điện thoại</FormLabel>
                  <FormControl>
                    <Input placeholder="0987654321" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* --- Nhóm 2: Bảo mật --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mật khẩu</FormLabel>
                    <FormControl>
                      <InputPassword placeholder="********" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nhập lại mật khẩu</FormLabel>
                    <FormControl>
                      <InputPassword placeholder="********" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            {/* --- Nhóm 3: Xác minh --- */}
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mã xác minh (OTP)</FormLabel>
                  <FormControl>
                    <Input placeholder="Nhập mã xác minh" {...field} />
                  </FormControl>
                  {/* Thêm mô tả để rõ ràng hơn cho người dùng nội bộ */}
                  <FormDescription>
                    Mã OTP đã được gửi đến email đăng ký của bạn.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button disabled={form.formState.isSubmitting} type="submit" className="w-full">
              {form.formState.isSubmitting ? (
                // Cải thiện spinner
                <span className="flex items-center justify-center gap-2">
                  <Spinner /> Đang xử lý...
                </span>
              ) : "Đăng ký"}
            </Button>

            <div className="text-center pt-2">
              <p className="text-sm text-muted-foreground">
                Bạn đã có tài khoản?
                <Link href="/auth/sign-in" className="font-semibold text-primary ml-1 hover:underline">
                  Đăng nhập
                </Link>
              </p>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default SignUpForm;