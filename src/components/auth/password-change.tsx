'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Lock, Eye, EyeOff, Check, Edit2, AlertCircle, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'react-hot-toast'
import { authClient } from '@/lib/auth-client'

// Password validation schema
const PasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Mật khẩu hiện tại không được để trống'),
    newPassword: z
      .string()
      .min(8, 'Mật khẩu mới phải có ít nhất 8 ký tự')
      .regex(/[A-Z]/, 'Mật khẩu phải chứa ít nhất một chữ hoa')
      .regex(/[a-z]/, 'Mật khẩu phải chứa ít nhất một chữ thường')
      .regex(/[0-9]/, 'Mật khẩu phải chứa ít nhất một số'),
    confirmPassword: z.string().min(1, 'Xác nhận mật khẩu không được để trống'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirmPassword'],
  });

// Form data type
type PasswordFormData = z.infer<typeof PasswordSchema>;

export function PasswordChange() {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Initialize form with react-hook-form and zod validation
  const form = useForm<PasswordFormData>({
    resolver: zodResolver(PasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: PasswordFormData) => {
    setIsLoading(true);
    try {
      await authClient.changePassword({
        newPassword: data.newPassword,
        currentPassword: data.currentPassword,
        revokeOtherSessions: true, // Optional: revoke all other sessions
      });
      
      toast.success('Mật khẩu đã được thay đổi thành công');
      setIsEditing(false);
      form.reset();
    } catch (error) {
      console.error(error);
      toast.error('Có lỗi xảy ra khi thay đổi mật khẩu');
    } finally {
      setIsLoading(false);
    }
  };

  // Cancel editing
  const cancelEditing = () => {
    form.reset();
    setIsEditing(false);
  };

  return (
    <Card className="shadow-md border border-gray-200 rounded-xl overflow-hidden mt-6">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Lock className="h-5 w-5 text-red-600" />
          Bảo mật tài khoản
        </CardTitle>
      </CardHeader>

      <CardContent className="p-6 space-y-6">
        <div className="pt-2">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <div className="bg-red-100 p-2 rounded-full">
                <Shield className="h-4 w-4 text-red-600" />
              </div>
              <p className="text-sm text-gray-500">Mật khẩu</p>
            </div>

            {!isEditing && (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                  onClick={() => setIsEditing(true)}
                >
                  <span className="flex items-center gap-1">
                    <Edit2 className="h-3.5 w-3.5" />
                    <span className="text-xs">Thay đổi mật khẩu</span>
                  </span>
                </Button>
              </div>
            )}
          </div>

          {isEditing ? (
            <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Mật khẩu hiện tại</label>
                  <div className="relative">
                    <Input
                      {...form.register('currentPassword')}
                      type={showCurrentPassword ? 'text' : 'password'}
                      className="border border-gray-300 rounded-lg focus:border-red-500 focus:ring-1 focus:ring-red-500 pr-10"
                      placeholder="Nhập mật khẩu hiện tại"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    >
                      {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {form.formState.errors.currentPassword && (
                    <div className="flex items-center gap-1 mt-1.5 text-red-500 text-xs">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{form.formState.errors.currentPassword.message}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Mật khẩu mới</label>
                  <div className="relative">
                    <Input
                      {...form.register('newPassword')}
                      type={showNewPassword ? 'text' : 'password'}
                      className="border border-gray-300 rounded-lg focus:border-red-500 focus:ring-1 focus:ring-red-500 pr-10"
                      placeholder="Nhập mật khẩu mới"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {form.formState.errors.newPassword && (
                    <div className="flex items-center gap-1 mt-1.5 text-red-500 text-xs">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{form.formState.errors.newPassword.message}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Xác nhận mật khẩu mới</label>
                  <div className="relative">
                    <Input
                      {...form.register('confirmPassword')}
                      type={showConfirmPassword ? 'text' : 'password'}
                      className="border border-gray-300 rounded-lg focus:border-red-500 focus:ring-1 focus:ring-red-500 pr-10"
                      placeholder="Nhập lại mật khẩu mới"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {form.formState.errors.confirmPassword && (
                    <div className="flex items-center gap-1 mt-1.5 text-red-500 text-xs">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{form.formState.errors.confirmPassword.message}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 justify-end mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-9 px-4 border-gray-300 text-gray-700 hover:bg-gray-50"
                    onClick={cancelEditing}
                    disabled={isLoading}
                  >
                    Hủy
                  </Button>

                  <Button
                    type="submit"
                    size="sm"
                    className="h-9 px-4 bg-red-600 hover:bg-red-700 text-white"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Đang lưu...</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1">
                        <Check className="h-4 w-4" />
                        <span>Cập nhật mật khẩu</span>
                      </div>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          ) : (
            <div className="bg-red-50 border border-red-100 rounded-lg p-3 flex items-center justify-between mt-2">
              <span className="font-medium text-red-800">••••••••••••</span>
              <span className="text-xs px-2 py-1 rounded bg-red-100 text-red-800">
                Được bảo vệ
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}