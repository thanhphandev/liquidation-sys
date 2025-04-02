'use client'

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
// import { resetPassword } from '@/actions/auth.action';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { InputPassword } from '../ui/input-password';

const ResetPasswordSchema = z.object({
    password: z.string()
        .min(8, 'Mật khẩu phải có ít nhất 8 ký tự')
        .regex(/[A-Z]/, 'Mật khẩu phải có ít nhất một chữ cái viết hoa')
        .regex(/[a-z]/, 'Mật khẩu phải có ít nhất một chữ cái viết thường')
        .regex(/[0-9]/, 'Mật khẩu phải có ít nhất một số')
        .regex(/[\W_]/, 'Mật khẩu phải có ít nhất một ký tự đặc biệt'),
    confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
    message: "Mật khẩu không trùng khớp",
    path: ["confirmPassword"],
});

type ResetPasswordFormValues = z.infer<typeof ResetPasswordSchema>;

interface ResetPasswordFormProps {
    token: string;
}

const ResetPasswordForm = ({ token }: ResetPasswordFormProps) => {
    const router = useRouter();
    const [isResetting, setIsResetting] = useState(false);

    const form = useForm<ResetPasswordFormValues>({
        resolver: zodResolver(ResetPasswordSchema),
        defaultValues: {
            password: '',
            confirmPassword: '',
        },
    });

    const onSubmit = async (values: ResetPasswordFormValues) => {
        try {
            setIsResetting(true);
            console.log('Reset password values:', values.password, token);
            //   const result = await resetPassword(token, values.password);
            const result = {
                success: true,
                message: 'Tính năng đang được phát triển!',
            };
            if (result.success) {
                toast.success(result.message);
                router.push('/auth/sign-in');
            } else {
                toast.error(result.message);
            }
        } catch (error) {
            console.error('Error resetting password:', error);
            toast.error('Đã xảy ra lỗi! Vui lòng thử lại sau.');
        } finally {
            setIsResetting(false);
        }
    };

    return (
        <Card className="w-full max-w-md mx-auto shadow-lg">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center">Đặt lại mật khẩu</CardTitle>
                <CardDescription className="text-center">
                    Tạo mật khẩu mới cho tài khoản của bạn
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Mật khẩu mới</FormLabel>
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
                                    <FormLabel>Xác nhận mật khẩu</FormLabel>
                                    <FormControl>
                                        <InputPassword placeholder="********" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button disabled={isResetting} type="submit" className="w-full">
                            {isResetting ? "Đang xử lý..." : "Đặt lại mật khẩu"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
            <CardFooter className="flex justify-center">
                <p className="text-sm text-muted-foreground">
                    Đã nhớ mật khẩu?{" "}
                    <Link href="/auth/sign-in" className="text-primary hover:underline">
                        Đăng nhập
                    </Link>
                </p>
            </CardFooter>
        </Card>
    );
};

export default ResetPasswordForm;
