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
    defaultValues: initialData || { name: "", uidCode: "", commissionRate: 0 },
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
          toast.success(initialData ? "Cộng tác viên đã được cập nhật" : "Cộng tác viên đã được tạo");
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
            {["name", "uidCode", "commissionRate"].map((field) => (
              <FormField
                key={field}
                control={form.control}
                name={field as "name" | "uidCode" | "visitCount" | "orderCount" | "commissionRate"}
                render={({ field }) => {
                  switch (field.name) {
                    case "name":
                      return (
                        <FormItem>
                          <FormLabel>Tên cộng tác viên</FormLabel>
                          <FormControl>
                            <Input placeholder={"Nhập tên cộng tác viên"} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      );
                    case "uidCode":
                      return (
                        <FormItem>
                          <FormLabel>Mã cộng tác viên</FormLabel>
                          <FormControl>
                            <Input placeholder={"Nhập mã cộng tác viên"} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      );
                    case "commissionRate":
                      return (
                        <FormItem>
                          <FormLabel>Phần trăm hoa hồng</FormLabel>
                          <FormControl>
                            <Input
                              placeholder={"Nhập phần trăm hoa hồng"}
                              {...field}
                              type="number"
                              onChange={event => {
                                if(event.target.value === "") {
                                  return field.onChange(event.target.value);
                                }
                                return field.onChange(parseInt(event.target.value));
                              }}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      );
                    default:
                      return (<div></div>);
                  }
                }}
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
