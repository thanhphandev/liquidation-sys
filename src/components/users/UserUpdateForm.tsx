"use client";

import { useForm } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "../ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { IUserUpdate } from "@/types";
import { Check, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Input } from "../ui/input";
import { UserUpdateSchema } from "@/lib/validator";
import { updateUser } from "@/actions/user.action";
import vietnameseOfRole from "@/helpers/vietnameseOfRole";

const modelName = "người dùng";
const roles = [
  "admin",
  "staff"
];

export default function UserUpdateForm({ id, initialData }: { id: string, initialData: IUserUpdate }) {

  const router = useRouter();

  const form = useForm<IUserUpdate>({
    resolver: zodResolver(UserUpdateSchema),
    defaultValues: initialData
  });


  const onSubmit = async (data: IUserUpdate) => {
    try {
      const result = await updateUser(id, data);

      if (result.success) {
        toast.success(`Cập nhật ${modelName} thành công`);
        router.push("/admin/users");
      } else {
        toast.error(result.message || `Có lỗi xảy ra khi cập nhật ${modelName}.`);
      }
    } catch (error) {
      console.error("Error update users:", error);
      toast.error(`Có lỗi xảy ra khi cập nhật ${modelName}.`);
    }
  };
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Cập nhật người dùng</CardTitle>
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
                      value={field.value ?? ""}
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
                    {`Cập nhật ${modelName}`}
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



