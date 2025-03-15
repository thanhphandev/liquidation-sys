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
import { createSubcategory } from "@/actions/categories.action";
import { CategoryInputSchema } from "@/lib/validator";
import { generateSlug } from "@/lib/utils";

interface CategoryFormProps {
  categoryId: string;
  setIsOpen: (value: boolean) => void;
}

export function SubcategoryForm({ categoryId, setIsOpen }: CategoryFormProps) {
  const router = useRouter();

  const form = useForm<z.infer<typeof CategoryInputSchema>>({
    resolver: zodResolver(CategoryInputSchema),
    defaultValues: { name: "", slug: "", image_url: "" },
  });

  // Xử lý submit form
  const onSubmit = useCallback(
    async (values: z.infer<typeof CategoryInputSchema>) => {
      try {
        values.slug = generateSlug(values.name);
        const result = await createSubcategory(categoryId, values);

        if (result.success) {
          setIsOpen(false);
          toast.success("Tạo danh mục con thành công");
          router.refresh();
        } else {
          toast.error(result.message || "Đã xảy ra lỗi");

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
        toast.error("Đã xảy ra lỗi khi xử lý danh mục");
        console.error(error);
      }
    },
    [form, router, categoryId, setIsOpen]
  );

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{"Tạo danh mục con mới"}</CardTitle>
        <CardDescription>
          {"Điền thông tin để tạo danh mục con mới"}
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

            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Đang xử lý..." : "Tạo danh mục"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

