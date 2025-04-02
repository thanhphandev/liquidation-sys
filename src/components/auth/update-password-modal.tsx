"use client"
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { InputPassword } from "../ui/input-password";
import { Button } from "../ui/button";
import { changePassword } from "@/actions/auth.action";
import { Switch } from "../ui/switch";
import toast from "react-hot-toast";

const UpdatePasswordSchema = z.object({
  currentPassword: z.string(),
  newPassword: z.string().min(6, { message: 'Mật khẩu phải có ít nhất 6 ký tự.' }),
  confirmNewPassword: z.string(),
  revokeOtherSessions: z.boolean()
}).refine(({ newPassword, confirmNewPassword }) => newPassword === confirmNewPassword, {
  message: "Nhập lại mật khẩu chưa chính xác",
  path: ["confirmNewPassword"]
});

type UpdatePasswordFormValues = z.infer<typeof UpdatePasswordSchema>;

export default function UpdatePasswordModal({ onCloseAction }: { onCloseAction: () => void }) {

  const form = useForm<UpdatePasswordFormValues>({
    resolver: zodResolver(UpdatePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmNewPassword: '',
      revokeOtherSessions: false
    },
  });

  const onSubmit = async (data: UpdatePasswordFormValues) => {
    const { currentPassword, newPassword, revokeOtherSessions } = data;
    try {
      const result = await changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions
      })
      if(result.success) {
        toast.success(result.message)
        onCloseAction()
      } else {
        toast.error(result.message)
      }
    } catch(e){
      console.error("Error when update password ", e)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 px-2">
        <FormField
          control={form.control}
          name="currentPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mật khẩu hiện tại</FormLabel>
              <FormControl>
                <InputPassword placeholder="********" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="newPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mật khẩu mới</FormLabel>
              <FormControl>
                <InputPassword placeholder="********" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmNewPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nhập lại mật khẩu mới</FormLabel>
              <FormControl>
                <InputPassword placeholder="********" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="revokeOtherSessions"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Đăng xuất trên các thiết bị khác?</FormLabel>
              <FormControl>
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
              />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className='flex flex-row gap-2 justify-center'>
          <Button disabled={form.formState.isSubmitting} type="submit">
            {form.formState.isSubmitting ? "Đang xử lý..." : "Xác nhận"}
          </Button>
          <Button variant={"outline"} onClick={() => onCloseAction()}>
            Hủy
          </Button>
        </div>
      </form>
    </Form>
  )
}
