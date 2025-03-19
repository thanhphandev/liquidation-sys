"use client"
import { ModalAction } from '@/components/widgets/modal-action';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { SettingInputSchema } from "@/lib/validator";
import { ISetting } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Check, Loader2 } from "lucide-react";
import { updateSetting } from "@/actions/setting.action";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from 'react';

type Props = {
  initialData: ISetting;
}

export default function SetingForm({ initialData }: Props) {

  const router = useRouter();
  const [isOpenModal, setIsOpenModal] = useState(false);

  const form = useForm<ISetting>({
    resolver: zodResolver(SettingInputSchema),
    defaultValues: initialData
  });


  const onSubmit = async (data: ISetting) => {
    try {

      if (!form.formState.isDirty) return;

      const result = await updateSetting(data);

      if (result.success) {
        toast.success("Cập nhật thông tin thành công");
        router.refresh();
      } else {
        toast.error("Có lỗi xảy ra khi cập nhật thông tin.");
      }
    } catch (error) {
      console.error("Error update setting:", error);
      toast.error("Có lỗi xảy ra khi cập nhật thông tin");
    }
  };

  const onReset = () => {
    if (form.formState.isDirty) {
      setIsOpenModal(true)
    }
  }

  const confirmReset = () => {
    form.reset();
    setIsOpenModal(false)
  }

  return (
    <>
      <Card className="w-full">
        <CardHeader>
          <CardTitle>{"Cài đặt trang web"}</CardTitle>
          <CardDescription>
            Thông tin cấu hình của trang web
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="siteName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tên Website *</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Nhập tên website"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="metaTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Meta title *</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Nhập meta title"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="metaDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Meta Description *</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Nhập meta description"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="contactPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Số điện thoại liên hệ *</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Nhập số điện thoại liên hệ"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="contactEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email liên hệ *</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Nhập email liên hệ"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="contactEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email liên hệ *</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Nhập email liên hệ"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="maintenanceMode"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                    <div className="space-y-0.5">
                      <FormLabel>Chế độ bảo trì</FormLabel>
                      <FormDescription>
                        Đưa trang web vào chế độ bảo trì
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField
                  control={form.control}
                  name="minPaymentAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Giá tối thiểu (VNĐ) *</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          min={0}
                          onChange={event => {
                            if (event.target.value === "") {
                              return field.onChange(event.target.value);
                            }
                            return field.onChange(Number(event.target.value));
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="affiliateCommissionRate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Chỉ số hoa hồng *</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          // onChange={(e) => field.onChange(Number(e.target.value))}
                          min={0}
                          step={0.01}
                          onChange={event => {
                            if (event.target.value === "") {
                              return field.onChange(event.target.value);
                            }
                            return field.onChange(Number(event.target.value));
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => onReset()}
                >
                  Hủy bỏ thay đổi
                </Button>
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
                      {"Cập Nhật Thông Tin"}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      <ModalAction isOpen={isOpenModal} setIsOpen={setIsOpenModal} title={"Hủy thay đổi"}>
        <div className='flex flex-col items-center gap-2'>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            className="w-30 h-30 stroke-red-400"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
          </svg>
          <h3 className='font-bold text-2xl'>Bạn muốn hủy toàn bộ thay đổi vừa thực hiện?</h3>
          <p>Lưu ý hành động này sẽ không thể khôi phục</p>
          <div className='flex flex-row gap-2 justify-center'>
            <Button onClick={() => confirmReset()}>
              Xác nhận
            </Button>
            <Button variant={"outline"} onClick={() => setIsOpenModal(false)}>
              Hủy
            </Button>
          </div>
        </div>
      </ModalAction>
    </>
  )
}

