"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { SettingInputSchema } from "@/lib/validator";
import { ISetting } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

type Props = {
  initialData: ISetting;
}

export default function SetingForm({ initialData }: Props) {

  console.log(initialData)

  const form = useForm<ISetting>({
    resolver: zodResolver(SettingInputSchema),
    defaultValues: initialData
  });


  const onSubmit = async (data: ISetting) => {
  };

  return (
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
                          return field.onChange(parseInt(event.target.value));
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
                        onChange={event => {
                          if (event.target.value === "") {
                            return field.onChange(event.target.value);
                          }
                          return field.onChange(parseInt(event.target.value));
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

