"use client";

import { useForm } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Button } from "../ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { ICollaboratorInput, ICollaboratorUpdate } from "@/types";
import { Check, Loader2 } from "lucide-react";
import { updateCollaborator } from "@/actions/collaborator.action";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Input } from "../ui/input";
import { CollaboratorUpdateSchema } from "@/lib/validator";

const modelName = "cộng tác viên";

export default function CollaboratorUpdateForm({ id, initialData }: { id: string, initialData: ICollaboratorInput }) {

  const router = useRouter();

  const form = useForm<ICollaboratorUpdate>({
    resolver: zodResolver(CollaboratorUpdateSchema),
    defaultValues: initialData
  });


  const onSubmit = async (data: ICollaboratorUpdate) => {
    try {
      const result = await updateCollaborator(id, data);

      if (result.success) {
        toast.success(`Cập nhật ${modelName} thành công`);
        router.push("/admin/collaborators");
      } else {
        toast.error(result.message || `Có lỗi xảy ra khi cập nhật ${modelName}.`);
      }
    } catch (error) {
      console.error("Error update collaborator:", error);
      toast.error(`Có lỗi xảy ra khi cập nhật ${modelName}.`);
    }
  };
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Cập nhật cộng tác viên</CardTitle>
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
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Số điện thoại</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      value={field.value || ''}
                      placeholder={`Nhập số điện thoại`}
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


