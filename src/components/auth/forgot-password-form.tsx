'use client'

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
// import { requestPasswordReset } from '@/actions/auth.action';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const ForgotPasswordSchema = z.object({
    email: z.string().email('Email không hợp lệ'),
});

type ForgotPasswordFormValues = z.infer<typeof ForgotPasswordSchema>;

const ForgotPasswordForm = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<ForgotPasswordFormValues>({
        resolver: zodResolver(ForgotPasswordSchema),
        defaultValues: {
            email: '',
        },
    });

    const onSubmit = async (values: ForgotPasswordFormValues) => {
        try {
            //   const result = await requestPasswordReset(values.email);
            const result = {
                success: true,
                message: 'Chức năng đang được phát triển!',
            };
            console.log('Request password reset result:', values.email);
            if (result.success) {
                setIsSubmitted(true);
                toast.success(result.message);
            } else {
                toast.error(result.message);
            }
        } catch (error) {
            console.error('Error requesting password reset:', error);
            toast.error('Đã xảy ra lỗi! Vui lòng thử lại sau.');
        }
    };

    if (isSubmitted) {
        return (
            <Card className="w-full max-w-md mx-auto shadow-lg">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold text-center">Email đã gửi</CardTitle>
                    <CardDescription className="text-center">
                        Chúng tôi đã gửi một email chứa liên kết đặt lại mật khẩu đến địa chỉ email của bạn.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-center">
                    <p className="text-sm text-muted-foreground">
                        Vui lòng kiểm tra hộp thư đến của bạn và làm theo hướng dẫn để đặt lại mật khẩu.
                        Liên kết chỉ có hiệu lực trong 1 giờ.
                    </p>
                    <Button asChild className="w-full">
                        <Link href="/auth/sign-in">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Quay lại trang đăng nhập
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full max-w-md mx-auto shadow-lg">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center">Quên mật khẩu</CardTitle>
                <CardDescription className="text-center">
                    Nhập địa chỉ email của bạn để nhận liên kết đặt lại mật khẩu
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
                            {form.formState.isSubmitting ? "Đang xử lý..." : "Gửi liên kết đặt lại"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
            <CardFooter className="flex justify-center">
                <Link href="/auth/sign-in" className="text-sm text-primary hover:underline flex items-center">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Quay lại trang đăng nhập
                </Link>
            </CardFooter>
        </Card>
    );
};

export default ForgotPasswordForm;
