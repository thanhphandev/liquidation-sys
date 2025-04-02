'use client'

import { useState } from 'react'
import { formatDate } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { User, Mail, Phone, Calendar, Link, Check, Edit2, Copy, AlertCircle } from 'lucide-react'
import { changeReferralCode } from '@/actions/collaborator-profile.action'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'react-hot-toast'
import { ReferralCodeSchema } from '@/lib/validator'

// Form data type
type ReferralFormData = {
    referralCode: string
}

interface ProfileDetailsProps {
    name: string
    email: string
    phone: string
    memberSince: Date
    referralCode: string
}

export function ProfileDetails({ name, email, phone, memberSince, referralCode: initialReferralCode }: ProfileDetailsProps) {
    const [isEditing, setIsEditing] = useState(false)
    const [referralCode, setReferralCode] = useState(initialReferralCode)
    const [isLoading, setIsLoading] = useState(false)
    const [showCopied, setShowCopied] = useState(false)

    // Initialize form with react-hook-form and zod validation
    const form = useForm<ReferralFormData>({
        resolver: zodResolver(z.object({
            referralCode: ReferralCodeSchema.transform((val) => val.trim().replace(/\s+/g, ''))
        })),
        defaultValues: {
            referralCode: initialReferralCode
        }
    });
    
    
    
    const onSubmit = async (data: ReferralFormData) => {
        const cleanedReferralCode = data.referralCode.trim().replace(/\s+/g, '').toUpperCase();
    
        if (!cleanedReferralCode) {
            toast.error('Mã giới thiệu không được để trống');
            return;
        }
    
        if (cleanedReferralCode === referralCode) {
            setIsEditing(false);
            return;
        }
    
        setIsLoading(true);
        try {
            const result = await changeReferralCode(cleanedReferralCode);
            if (result.success) {
                setReferralCode(cleanedReferralCode);
                toast.success('Cập nhật mã giới thiệu thành công');
                setIsEditing(false);
            } else {
                toast.error(result.message || 'Có lỗi xảy ra khi cập nhật mã giới thiệu');
            }
        } catch (error) {
            console.error(error);
            toast.error('Có lỗi xảy ra khi cập nhật mã giới thiệu');
        } finally {
            setIsLoading(false);
        }
    };
    

    // Handle copy to clipboard
    const copyToClipboard = () => {
        navigator.clipboard.writeText(referralCode)
        setShowCopied(true)
        setTimeout(() => setShowCopied(false), 2000)
    }

    // Cancel editing
    const cancelEditing = () => {
        form.reset({ referralCode })
        setIsEditing(false)
    }

    return (
        <Card className="shadow-md border border-gray-200 rounded-xl overflow-hidden">
            <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                    <User className="h-5 w-5 text-blue-600" />
                    Thông tin cá nhân
                </CardTitle>
            </CardHeader>

            <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                        <User className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm text-gray-500">Họ và tên</p>
                        <p className="font-medium text-gray-900">{name}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="bg-green-100 p-3 rounded-full">
                        <Mail className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="font-medium text-gray-900">{email}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="bg-amber-100 p-3 rounded-full">
                        <Phone className="h-5 w-5 text-amber-600" />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm text-gray-500">Số điện thoại</p>
                        <p className="font-medium text-gray-900">{phone}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="bg-purple-100 p-3 rounded-full">
                        <Calendar className="h-5 w-5 text-purple-600" />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm text-gray-500">Ngày tham gia</p>
                        <p className="font-medium text-gray-900">{formatDate(memberSince)}</p>
                    </div>
                </div>

                <div className="pt-2 border-t">
                    <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                            <div className="bg-indigo-100 p-2 rounded-full">
                                <Link className="h-4 w-4 text-indigo-600" />
                            </div>
                            <p className="text-sm text-gray-500">Mã giới thiệu</p>
                        </div>

                        {!isEditing && (
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 px-2 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                                    onClick={copyToClipboard}
                                >
                                    {showCopied ? (
                                        <span className="flex items-center gap-1">
                                            <Check className="h-3.5 w-3.5" />
                                            <span className="text-xs">Đã sao chép</span>
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1">
                                            <Copy className="h-3.5 w-3.5" />
                                            <span className="text-xs">Sao chép</span>
                                        </span>
                                    )}
                                </Button>

                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 px-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                    onClick={() => setIsEditing(true)}
                                >
                                    <span className="flex items-center gap-1">
                                        <Edit2 className="h-3.5 w-3.5" />
                                        <span className="text-xs">Thay đổi</span>
                                    </span>
                                </Button>
                            </div>
                        )}
                    </div>

                    {isEditing ? (
                        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-2">
                            <div className="space-y-3">
                                <div>
                                    <Input
                                        {...form.register('referralCode')}
                                        className="border border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                                        placeholder="Nhập mã giới thiệu mới"
                                    />

                                    {form.formState.errors.referralCode && (
                                        <div className="flex items-center gap-1 mt-1.5 text-red-500 text-xs">
                                            <AlertCircle className="h-3.5 w-3.5" />
                                            <span>{form.formState.errors.referralCode.message}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex gap-2 justify-end">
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
                                        className="h-9 px-4 bg-indigo-600 hover:bg-indigo-700 text-white"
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
                                                <span>Lưu thay đổi</span>
                                            </div>
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </form>
                    ) : (
                        <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-3 flex items-center justify-between mt-2">
                            <span className="font-medium text-indigo-800">{referralCode}</span>
                            <span className={`text-xs px-2 py-1 rounded ${referralCode.length >= 10 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                {referralCode.length >= 10 ? 'Mã mạnh' : 'Mã cơ bản'}
                            </span>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
