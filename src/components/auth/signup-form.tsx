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



const SignUpForm = () => {
    const router = useRouter();
    const form = useForm<ISignUp>({
        resolver: zodResolver(SignUpSchema),
        defaultValues: {
            email: "",
            password: "",
            phone: "",
            name: "",
        },
    });

    const onSubmit = async (values: ISignUp) => {
        try {
            const result = await signUpAction(values);
            if (result.success) {
                toast.success("Đăng ký thành công");
                router.push("/admin/dashboard");
            } else {
                toast.error(result.message);
            }
        } catch (error) {
            console.log(`❌ Failed to sign up:`, error);
            toast.error("Đã xảy ra lỗi");
        }
    };

    return (
        <Card className="w-full max-w-2xl mx-auto shadow-lg">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center">Đăng ký tài khoản</CardTitle>
                <CardDescription className="text-center">
                    Nhập thông tin của bạn để tạo tài khoản mới
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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

                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Mật khẩu</FormLabel>
                                    <FormControl>
                                        <Input type="password" placeholder="********" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        Mật khẩu phải có ít nhất 8 ký tự
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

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

                        <Button disabled={form.formState.isSubmitting} type="submit" className="w-full">
                            {form.formState.isSubmitting ? "Đang xử lý..." : "Đăng ký"}
                        </Button>

                        <div className="text-center mt-4">
                            <p className="text-sm text-gray-500">
                                Bạn đã có tài khoản?
                                <a href="/login" className="font-semibold text-primary ml-1">
                                    Đăng nhập
                                </a>
                            </p>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
};

export default SignUpForm;