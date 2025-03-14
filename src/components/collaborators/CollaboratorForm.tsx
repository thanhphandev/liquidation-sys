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
import { CollaboratorInputSchema } from "@/lib/validator";
import { CollaboratorType } from "@/models/collaborator.model";
import { createCollaborator, updateCollaborator } from "@/actions/collaborator.action";

interface CollaboratorFormProps {
  initialData?: Partial<CollaboratorType>;
  collaboratorId?: string;
  setIsOpen: (value: boolean) => void;
}

export default function CollaboratorForm({ initialData, collaboratorId, setIsOpen }: CollaboratorFormProps) {
  const router = useRouter();

  const form = useForm<z.infer<typeof CollaboratorInputSchema>>({
    resolver: zodResolver(CollaboratorInputSchema),
    defaultValues: initialData || { name: "", uidCode: "" },
  });

  // Xử lý submit form
  const onSubmit = useCallback(
    async (values: z.infer<typeof CollaboratorInputSchema>) => {
      try {
        let result;

        if (initialData && collaboratorId) {
          result = await updateCollaborator(collaboratorId, values);
        } else {
          result = await createCollaborator(values);
        }

        if (result.success) {
          setIsOpen(false);
          toast.success(initialData ? "Danh mục đã được cập nhật" : "Danh mục đã được tạo");
          router.refresh();
          if (!initialData) form.reset();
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
    [form, router, initialData, collaboratorId, setIsOpen]
  );

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{initialData ? "Cập nhật cộng tác viên" : "Tạo cộng tác viên mới"}</CardTitle>
        <CardDescription>
          {initialData ? "Cập nhật thông tin cộng tác viên hiện có" : "Điền thông tin để tạo cộng tác viên mới"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {["name", "uidCode", ].map((field) => (
              <FormField
                key={field}
                control={form.control}
                name={field as "name" | "uidCode" | "visitCount" | "orderCount"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{field.name === "name" ? "Tên cộng tác viên" : "Mã cộng tác viên"}</FormLabel>
                    <FormControl>
                      <Input placeholder={field.name === "name" ? "Nhập tên cộng tác viên" : "Nhập mã cộng tác viên"} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Đang xử lý..." : initialData ? "Cập nhật" : "Tạo cộng tác viên"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
