"use client"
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
import toast from "react-hot-toast";
import { createOrUpdateSettings } from '@/actions/setting.action';
import BannerUploader from './banner-uploader';
import { useQueryClient } from '@tanstack/react-query'
import { useSettingsQuery } from "@/hooks/use-setting-query";
import { useEffect } from "react";

export default function SettingForm() {
  const queryClient = useQueryClient();
  const { data: settingsData } = useSettingsQuery();
  const form = useForm<ISetting>({
    resolver: zodResolver(SettingInputSchema),
    defaultValues: {
      siteName: "",
      siteLogo: "",
      metaTitle: "",
      metaDescription: "",
      contactPhone: "",
      contactEmail: "",
      maintenanceMode: false,
      minPaymentAmount: 0,
      banners: [],
      facebookLink: "",
      zaloLink: "",
    }
  });

  const onSubmit = async (data: ISetting) => {
    try {
      const result = await createOrUpdateSettings(data);
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      toast.success(result.message);

      queryClient.invalidateQueries({ queryKey: ['settings'] })

    } catch (error) {
      console.error("Error update setting:", error);
      toast.error("Có lỗi xảy ra khi cập nhật thông tin");
    }
  };

  useEffect(() =>{
    if (settingsData) {
      form.reset(settingsData);
    }
  }, [settingsData, form]);


  return (
    <Card className="w-full">
      <CardHeader className="md:px-6">
        <CardTitle className="text-xl md:text-2xl">{"Cài đặt trang web"}</CardTitle>
        <CardDescription className="text-sm md:text-base">
          Thông tin cấu hình của trang web
        </CardDescription>
      </CardHeader>

      <CardContent className="px-4 md:px-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
              {/* Basic Info Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Thông tin cơ bản</h3>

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
                          className="w-full"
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
                          className="w-full"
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
                      <FormLabel>Email liên hệ</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Nhập email liên hệ"
                          className="w-full"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* SEO Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Thông tin SEO</h3>

                <FormField
                  control={form.control}
                  name="metaTitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Meta title (SEO)</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Nhập meta title"
                          className="w-full"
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
                      <FormLabel>Meta Description (SEO)</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Nhập meta description"
                          className="w-full"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="facebookLink"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Facebook</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Nhập link Facebook"
                          className="w-full"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="zaloLink"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Zalo</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Nhập link Zalo"
                          className="w-full"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* System Settings Section */}
            <div className="pt-4 border-t">
              <h3 className="text-lg font-medium mb-4">Cài đặt hệ thống</h3>

              <FormField
                control={form.control}
                name="maintenanceMode"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 md:p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">Chế độ bảo trì</FormLabel>
                      <FormDescription className="text-xs md:text-sm">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <FormField
                  control={form.control}
                  name="minPaymentAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Hạn mức tối thiểu rút cho CTV</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          min={0}
                          className="w-full"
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
            </div>
            {/* Add BannerUploader here */}
            <div className="pt-4 border-t">
              <BannerUploader form={form} />
            </div>

            <div className="flex justify-end pt-4">
              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="w-full sm:w-auto px-4 md:px-6"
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
  );
}
