"use client";

import { useCallback } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createCategory } from "@/actions/categories.action";
import { CategoryInputSchema } from "@/lib/validator";
import { CategoryType } from "@/models/category.model";
import { generateSlug } from "@/lib/utils";

interface CategoryFormProps {
  initialData?: Partial<CategoryType>;
}

export function CategoryForm({ initialData }: CategoryFormProps) {
  const router = useRouter();

  // Sử dụng react-hook-form để quản lý form
  const form = useForm<z.infer<typeof CategoryInputSchema>>({
    resolver: zodResolver(CategoryInputSchema),
    defaultValues: initialData || { name: "", slug: "", image_url: "" },
  });

  // Hàm xử lý gửi form
  const onSubmit = useCallback(
    async (values: z.infer<typeof CategoryInputSchema>) => {
      try {
        values.slug = generateSlug(values.name);
        const result = await createCategory(values);

        if (result.success) {
          toast.success("Danh mục đã được tạo thành công");
          router.refresh();
          if (!initialData) form.reset();
        } else {
          toast.error(result.message || "Đã xảy ra lỗi");

          // Hiển thị tất cả lỗi từ server
          if (result.errors) {
            Object.entries(result.errors).forEach(([key, value]) => {
              form.setError(key as keyof typeof values, {
                type: "manual",
                message: (value as any)._errors?.join(", ") || "Lỗi không xác định",
              });
            });
          }
        }
      } catch (error) {
        toast.error("Đã xảy ra lỗi khi tạo danh mục");
        console.error(error);
      }
    },
    [form, router, initialData]
  );

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{initialData ? "Cập nhật danh mục" : "Tạo danh mục mới"}</CardTitle>
        <CardDescription>
          {initialData ? "Cập nhật thông tin cho danh mục hiện có" : "Điền thông tin để tạo danh mục mới"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {["name", "image_url"].map((field) => (
              <FormField
                key={field}
                control={form.control}
                name={field as "name" | "image_url"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{field.name === "name" ? "Tên danh mục" : "Địa chỉ hình ảnh"}</FormLabel>
                    <FormControl>
                      <Input placeholder={field.name === "name" ? "Nhập tên danh mục" : "Nhập đường dẫn hình ảnh"} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}

            {/* Hiển thị toàn bộ lỗi validate ở dưới cùng */}
            {Object.keys(form.formState.errors).length > 0 && (
              <div className="p-3 bg-red-100 text-red-600 rounded-md">
                <h4 className="font-semibold">Lỗi nhập liệu:</h4>
                <ul className="list-disc list-inside">
                  {Object.entries(form.formState.errors).map(([key, error]) => (
                    <li key={key}>{(error as any).message}</li>
                  ))}
                </ul>
              </div>
            )}

            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Đang xử lý..." : initialData ? "Cập nhật" : "Tạo danh mục"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
