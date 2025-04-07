"use client";

import { useCallback } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createCategory, updateCategory } from "@/actions/categories.action";
import { CategoryInputSchema } from "@/lib/validator";
import { CategoryType } from "@/models/category.model";
import { generateSlug } from "@/lib/utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface CategoryFormProps {
  initialData?: Partial<CategoryType>;
  categoryId?: string;
  setIsOpen: (value: boolean) => void;
}

export function CategoryForm({ initialData, categoryId, setIsOpen }: CategoryFormProps) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof CategoryInputSchema>) => {
      values.slug = generateSlug(values.name);
      return initialData && categoryId
        ? updateCategory(categoryId, values)
        : createCategory(values);
    },
    onSuccess: (result) => {
      if (result.success) {
        toast.success(initialData ? "Danh mục đã được cập nhật" : "Danh mục đã được tạo");
        queryClient.invalidateQueries({ queryKey: ["categories"] });
        setIsOpen(false);
        if (!initialData) form.reset();
      } else {
        toast.error(result.message || "Đã xảy ra lỗi");
      }
    },
    onError: () => {
      toast.error("Đã xảy ra lỗi khi xử lý danh mục");
    }
  });
  
  const form = useForm<z.infer<typeof CategoryInputSchema>>({
    resolver: zodResolver(CategoryInputSchema),
    defaultValues: initialData || { name: "", slug: "", image_url: "" },
  });

  const onSubmit = useCallback(
    (values: z.infer<typeof CategoryInputSchema>) => {
      mutation.mutate(values);
    },
    [mutation]
  );
  

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{initialData ? "Cập nhật danh mục" : "Tạo danh mục mới"}</CardTitle>
        <CardDescription>
          {initialData ? "Cập nhật thông tin danh mục hiện có" : "Điền thông tin để tạo danh mục mới"}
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

            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Đang xử lý..." : initialData ? "Cập nhật" : "Tạo danh mục"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
