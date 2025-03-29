"use client";

import { useForm } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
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
import { RefreshCw } from "lucide-react";
import { generateReferralCode } from "@/lib/utils";

export default function CollaboratorCreateForm() {
  const router = useRouter();

  const form = useForm<ICollaboratorInput>({
    resolver: zodResolver(CollaboratorInputSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      referralCode: "",
      commissionRate: 10,
    }
  });

  const onSubmit = async (data: ICollaboratorInput) => {
    try {
      const result = await createCollaborator(data);

      if (result.success) {
        toast.success(`${result.message}`);
        router.push("/admin/collaborators");
      } else {
        toast.error(result.message || `Đã có lỗi xảy ra khi tạo cộng tác viên.`);
      }
    } catch (error) {
      console.error("Error creating product:", error);
      toast.error("Có lỗi xảy ra khi tạo sản phẩm.");
    }
  };

  return (
    <div className="container mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Thêm cộng tác viên</CardTitle>
          <CardDescription>
            Nhập thông tin cộng tác viên
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>{`Tên cộng tác viên *`}</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder={`Nhập tên cộng tác viên`}
                          className="w-full"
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
                          className="w-full"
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
                          className="w-full"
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
                          type="password"
                          placeholder={`Nhập mật khẩu`}
                          className="w-full"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="referralCode"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Mã cộng tác viên</FormLabel>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                        <FormControl className="flex-grow">
                          <Input
                            {...field}
                            placeholder="Nhập mã cộng tác viên"
                            className="w-full"
                          />
                        </FormControl>
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full sm:w-auto"
                          onClick={() => form.setValue("referralCode", generateReferralCode())}
                        >
                          <RefreshCw className="h-4 w-4 mr-2" />
                          Random
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="commissionRate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phần trăm hoa hồng</FormLabel>
                      <FormControl>
                        <Input
                         placeholder={`Mức hoa hồng %`}
                          type="number"
                          {...field}
                          min={0}
                          onChange={(e) => {
                            const value = e.target.value;
                            field.onChange(value ? Number(value) : "");
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end mt-6">
                <Button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="px-6 w-full sm:w-auto"
                >
                  {form.formState.isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Đang xử lý...
                    </>
                  ) : (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Tạo công tác viên
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}