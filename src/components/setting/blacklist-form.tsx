"use client"
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2, Trash2, Plus, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BlacklistType } from "@/models/blacklist.model";
import { addToBlacklist, removeFromBlacklist } from "@/actions/blacklist.action";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { BlacklistSchema } from '@/lib/validator';
import type { IBlacklistInput } from '@/types';

interface BlacklistFormProps {
  initialData: BlacklistType[];
}

export default function BlacklistForm({ initialData }: BlacklistFormProps) {
  const [blacklistItems, setBlacklistItems] = useState<BlacklistType[]>(initialData || []);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setBlacklistItems(initialData || []);
  }, [initialData]);

  const form = useForm<IBlacklistInput>({
    resolver: zodResolver(BlacklistSchema),
    defaultValues: {
      ipAddress: ""
    }
  });

  const onSubmit = async (data: IBlacklistInput) => {
    // Check if IP already exists in the blacklist
    if (blacklistItems.some(item => item.ipAddress === data.ipAddress)) {
      form.setError("ipAddress", { 
        message: "IP này đã tồn tại trong danh sách chặn" 
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      await addToBlacklist(data.ipAddress);
      form.reset();
      toast.success("Đã thêm IP vào danh sách chặn");
    } catch (error) {
      console.error("Error adding IP to blacklist:", error);
      toast.error("Có lỗi xảy ra khi thêm IP");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemoveIp = async (ipAddress: string) => {
    setIsSubmitting(true);
    
    try {
      await removeFromBlacklist(ipAddress);

      toast.success("Đã xóa IP khỏi danh sách chặn");
    } catch (error) {
      console.error("Error removing IP from blacklist:", error);
      toast.error("Có lỗi xảy ra khi xóa IP");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="md:px-6">
        <CardTitle className="text-xl md:text-2xl">Danh sách IP bị chặn</CardTitle>
        <CardDescription className="text-sm md:text-base">
          Quản lý các địa chỉ IP bị chặn truy cập vào hệ thống
        </CardDescription>
      </CardHeader>

      <CardContent className="px-4 md:px-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col md:flex-row gap-3 mb-6">
            <div className="flex-1">
              <FormField
                control={form.control}
                name="ipAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Nhập địa chỉ IP cần chặn"
                        className="w-full"
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <Button
              type="submit"
              disabled={isSubmitting}
              className="whitespace-nowrap"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Đang xử lý...
                </>
              ) : (
                <>
                  <Plus className="mr-2 h-4 w-4" />
                  Thêm IP
                </>
              )}
            </Button>
          </form>
        </Form>

        {blacklistItems.length === 0 ? (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Không có địa chỉ IP nào trong danh sách chặn
            </AlertDescription>
          </Alert>
        ) : (
          <div className="border rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60%]">Địa chỉ IP</TableHead>
                  <TableHead className="w-[30%]">Ngày thêm</TableHead>
                  <TableHead className="w-[10%] text-right">Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {blacklistItems.map((item) => (
                  <TableRow key={item._id}>
                    <TableCell className="font-medium">{item.ipAddress}</TableCell>
                    <TableCell>
                      {new Date(item.createdAt).toLocaleDateString('vi-VN', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveIp(item.ipAddress)}
                        disabled={isSubmitting}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}