"use client";

import { useForm } from "react-hook-form";
import { Card, CardContent,  CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { CollaboratorInputSchema } from "@/lib/validator";
import { Button } from "../ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { ICollaboratorInput } from "@/types";
import { Check, Loader2 } from "lucide-react";
import { createCollaborator } from "@/actions/collaborator.action";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Input } from "../ui/input";

const modelName = "cộng tác viên";

export default function CollaboratorCreateForm() {

  const router = useRouter();

  const form = useForm<ICollaboratorInput>({
    resolver: zodResolver(CollaboratorInputSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      role: "collaborator",
      collaboratorCode: "",
    }
  });


  const onSubmit = async (data: ICollaboratorInput) => {
      try {
          const result = await createCollaborator(data);

          if (result.success) {
              toast.success(`Tạo ${modelName} thành công`);
              router.push("/admin/collaborators");
          } else {
              toast.error(result.message || `Có lỗi xảy ra khi tạo ${modelName}.`);
          }
      } catch (error) {
          console.error("Error creating product:", error);
          toast.error("Có lỗi xảy ra khi tạo sản phẩm.");
      }
  };
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Thêm cộng tác viên</CardTitle>
        <CardDescription>
          Nhập thông tin cộng tác viên 
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>{`Tên ${modelName} *` }</FormLabel>
                            <FormControl>
                                <Input
                                    {...field}
                                    placeholder={`Nhập tên ${modelName}`}
                                />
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
                                <Input
                                    {...field}
                                    placeholder={`Nhập email`}
                                />
                            </FormControl>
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
                                <Input
                                    {...field}
                                    placeholder={`Nhập số điện thoại`}
                                />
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
                                <Input
                                    {...field}
                                    placeholder={`Nhập mật khẩu`}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="collaboratorCode"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Mã cộng tác viên</FormLabel>
                            <FormControl>
                                <Input
                                    {...field}
                                    placeholder={`Nhập mã cộng tác viên`}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="px-6"
              >
                {form.formState.isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Đang xử lý...
                  </>
                ) : (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    {`Tạo ${modelName}`}
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )

}

