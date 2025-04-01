'use client'

import React from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { IForgotPassworForm } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { ForgotPasswordSchema } from '@/lib/validator';
import { authClient } from '@/lib/auth-client';

const ForgotPasswordForm = () => {

  const form = useForm<IForgotPassworForm>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (values: IForgotPassworForm) => {
    try {
      const result = await authClient.forgetPassword({
        email: values.email,
        redirectTo: "/reset-password"
      });
      console.log(result)

    } catch (error) {
      console.error("❌ Failed to login:", error);
      toast.error("Đã xảy ra lỗi! Vui lòng thử lại sau.");
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">Quên mật khẩu?</CardTitle>
        <CardDescription className="text-center">
          Nhập email để reset mật khẩu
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
            <Button disabled={form.formState.isSubmitting} type="submit" className="w-full">
              {form.formState.isSubmitting ? "Đang xử lý..." : "Gửi"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default ForgotPasswordForm;

