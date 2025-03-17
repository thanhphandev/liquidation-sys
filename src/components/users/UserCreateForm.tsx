"use client";

import { useForm } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Form } from "../ui/form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "../ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { IUserInput } from "@/types";
import { Check, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Input } from "../ui/input";
import { UserInputSchema } from "@/lib/validator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import vietnameseOfRole from "@/helpers/vietnameseOfRole";
import { createUser } from "@/actions/user.action";

const modelName = "Người dùng";
const roles = [
  "collaborator",
  "admin",
  "user"
];

export default function UserCreateForm() {

  const router = useRouter();

  const form = useForm<IUserInput>({
    resolver: zodResolver(UserInputSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      role: "user",
    }
  });


  const onSubmit = async (data: IUserInput) => {
    try {
      const result = await createUser(data);

      if (result.success) {
        toast.success(`Tạo ${modelName} thành công`);
        router.push("/admin/users");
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
        <CardTitle>Thêm người dùng</CardTitle>
        <CardDescription>
          Nhập thông tin người dùng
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
                  <FormLabel>{`Tên ${modelName} *`}</FormLabel>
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
              name="role"
              render={({ field }) => {
                const selectedRole = field.value;
                return (
                  <FormItem>
                    <FormLabel>Danh mục *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn vai trò">
                          {selectedRole ? vietnameseOfRole(selectedRole): "Chọn vai trò"}
                          </SelectValue>
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {roles.map((item: string) => (
                          <SelectItem key={item} value={item}>
                            {vietnameseOfRole(item)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              }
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


