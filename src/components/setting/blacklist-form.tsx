"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2, Trash2, Plus, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BlacklistSchema } from "@/lib/validator";
import type { IBlacklistInput } from "@/types";
import { BlacklistType } from "@/models/blacklist.model";
import { addToBlacklist, getBlacklist, removeFromBlacklist } from "@/actions/blacklist.action";
import { formatDate } from "@/lib/utils";
import { useQuery, useQueryClient } from "@tanstack/react-query";

interface BlacklistFormProps {
  initialData: BlacklistType[];
}

export default function BlacklistForm({ initialData }: BlacklistFormProps) {
  const queryClient = useQueryClient();

  const { data: blacklists = [], isFetching } = useQuery({
    queryKey: ["blacklist"],
    queryFn: getBlacklist,
    initialData,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const form = useForm<IBlacklistInput>({
    resolver: zodResolver(BlacklistSchema),
    defaultValues: {
      ipAddress: "",
      fingerprint: "",
    },
  });

  const onSubmit = async (data: IBlacklistInput) => {
    const ipAddress = data.ipAddress.trim();
    const fingerprint = data.fingerprint?.trim();

    if (blacklists.some((item) => item.ipAddress === ipAddress)) {
      form.setError("ipAddress", { message: "IP này đã tồn tại trong danh sách chặn" });
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await addToBlacklist(ipAddress, fingerprint);
      if (result.success) {
        toast.success(result.message);
        form.reset();
        queryClient.invalidateQueries({ queryKey: ["blacklist"] });
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Error adding IP to blacklist:", error);
      toast.error("Lỗi khi thêm IP vào danh sách chặn");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemoveIp = async (ipAddress: string, fingerprint?: string) => {
    setIsDeleting(true);
    try {
      const result = await removeFromBlacklist(ipAddress, fingerprint);
      if (result.success) {
        toast.success(result.message);
        queryClient.invalidateQueries({ queryKey: ["blacklist"] });
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Error removing IP from blacklist:", error);
      toast.error("Có lỗi xảy ra khi xóa IP");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card className="w-full shadow-sm">
      <CardHeader className="px-4 md:px-6 pb-4">
        <CardTitle className="text-xl md:text-2xl font-bold">Danh sách IP bị chặn</CardTitle>
        <CardDescription className="text-sm md:text-base text-gray-500">
          Quản lý các địa chỉ IP bị chặn truy cập vào hệ thống
        </CardDescription>
      </CardHeader>

      <CardContent className="px-4 md:px-6 space-y-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="ipAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Địa chỉ IP</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Nhập địa chỉ IP cần chặn"
                        className="w-full"
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-red-500" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="fingerprint"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Fingerprint</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Nhập fingerprint cần chặn (không bắt buộc)"
                        className="w-full"
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-red-500" />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit" disabled={isSubmitting} className="whitespace-nowrap">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Đang xử lý...
                  </>
                ) : (
                  <>
                    <Plus className="mr-2 h-4 w-4" />
                    Thêm vào danh sách
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>

        <div className="mt-6">
          <h3 className="text-lg font-medium mb-3">Danh sách đã chặn</h3>

          {isFetching ? (
            <Alert className="bg-gray-50 border-gray-200">
              <Loader2 className="h-4 w-4 animate-spin text-gray-500" />
              <AlertDescription className="text-sm text-gray-700">Đang tải danh sách...</AlertDescription>
            </Alert>
          ) : blacklists.length === 0 ? (
            <Alert className="bg-blue-50 border-blue-200">
              <AlertCircle className="h-4 w-4 text-blue-500" />
              <AlertDescription className="text-sm text-blue-700">
                Không có địa chỉ IP nào trong danh sách chặn
              </AlertDescription>
            </Alert>
          ) : (
            <div className="border rounded-md overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50%] md:w-[20%]">Địa chỉ IP</TableHead>
                      <TableHead className="hidden md:table-cell w-[45%]">Fingerprint</TableHead>
                      <TableHead className="w-[40%] md:w-[30%]">Ngày thêm</TableHead>
                      <TableHead className="w-[10%] text-right">Thao tác</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {blacklists.map((item) => (
                      <TableRow key={item._id}>
                        <TableCell className="font-medium">{item.ipAddress}</TableCell>
                        <TableCell className="hidden md:table-cell text-gray-600 truncate">
                          {item.fingerprint || "-"}
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {formatDate(item.createdAt, true)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemoveIp(item.ipAddress, item.fingerprint)}
                            disabled={isDeleting}
                            className="hover:bg-red-50"
                          >
                            {isDeleting ? (
                              <Loader2 className="h-4 w-4 animate-spin text-red-500" />
                            ) : (
                              <Trash2 className="h-4 w-4 text-red-500" />
                            )}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
