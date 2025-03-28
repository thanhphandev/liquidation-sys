'use client'

import React from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ISignIn } from '@/types';
import { SignInSchema } from '@/lib/validator';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { getCurrentUser, loginAction } from '@/actions/auth.action';
import { useRouter } from 'next/navigation';
import { InputPassword } from '../ui/input-password';

const LoginForm = () => {
  const router = useRouter();

  const form = useForm<ISignIn>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: ISignIn) => {
    try {
      const result = await loginAction(values);

      if (!result.success) {
        return toast.error(result.message);
      }

      const user = await getCurrentUser();

      if (!user) {
        return toast.error(result.message);
      }

      toast.success("Đăng nhập thành công!");
      const redirectUrl = user.role === "collaborator"
        ? "/affiliate/dashboard"
        : "/admin/dashboard";

      router.push(redirectUrl);
    } catch (error) {
      console.error("❌ Failed to login:", error);
      toast.error("Đã xảy ra lỗi! Vui lòng thử lại sau.");
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">Đăng nhập</CardTitle>
        <CardDescription className="text-center">
          Nhập thông tin đăng nhập của bạn
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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

            <div className="flex items-center justify-between">

              <Link href="/forgot-password" className="text-sm font-medium text-primary">
                Quên mật khẩu?
              </Link>
            </div>

            <Button disabled={form.formState.isSubmitting} type="submit" className="w-full">
              {form.formState.isSubmitting ? "Đang xử lý..." : "Đăng nhập"}
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="flex flex-col">
        <div className="relative my-4 w-full">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t"></span>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Hoặc tiếp tục với
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full">
          <Button variant="outline" className="w-full">
            Google
          </Button>
          <Button variant="outline" className="w-full">
            Facebook
          </Button>
        </div>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-500">
            Bạn chưa có tài khoản?
            <a href="/signup" className="font-semibold text-primary ml-1">
              Đăng ký
            </a>
          </p>
        </div>
      </CardFooter>
    </Card>
  );
};

export default LoginForm;
