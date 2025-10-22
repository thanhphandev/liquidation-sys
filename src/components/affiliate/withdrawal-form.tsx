'use client'

import { IWithdrawalRequestInput } from '@/types'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { requestWithdrawal } from '@/actions/collaborator-profile.action'
import { toast } from 'react-hot-toast'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { formatMoney } from '@/lib/utils'
import { AlertCircle, Loader2, Pencil } from 'lucide-react'
import { useSettingsStore } from '@/stores/settings-store'
import { useForm } from 'react-hook-form'
import { Skeleton } from '@/components/ui/skeleton'
import { useQueryClient, useMutation } from '@tanstack/react-query'
import Link from 'next/link'

interface WithdrawalFormProps {
  isPending: boolean
  balance: number
  bankInfoComplete: boolean
}

export function WithdrawalForm({ isPending, balance = 0, bankInfoComplete }: WithdrawalFormProps) {
  const queryClient = useQueryClient()
  const { settings } = useSettingsStore()
  const minWithdrawalAmount = settings?.minPaymentAmount || 0

  const form = useForm<IWithdrawalRequestInput>({
    defaultValues: {
      amount: 0
    }
  })

  const requestWithdrawalMutation = useMutation({
    mutationFn: (data: IWithdrawalRequestInput) => requestWithdrawal(data.amount),
    onSuccess: (result) => {
      if (result.success) {
        toast.success(result.message)
        form.reset()
        queryClient.invalidateQueries({ queryKey: ['collaborator-profile'] })
        queryClient.invalidateQueries({ queryKey: ['collaborator-stats'] })
      } else {
        toast.error(result.message)
      }
    },
    onError: (error) => {
      console.error('Error requesting withdrawal:', error)
      toast.error('Có lỗi xảy ra khi gửi yêu cầu rút tiền')
    }
  })

  function onSubmit(data: IWithdrawalRequestInput) {
    if (data.amount > balance) {
      return toast.error('Số dư không đủ để thực hiện yêu cầu')
    }

    if (data.amount < minWithdrawalAmount) {
      return toast.error(`Số tiền rút tối thiểu là ${formatMoney(minWithdrawalAmount)}`)
    }

    requestWithdrawalMutation.mutate(data)
  }

  if (isPending) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-1/2 mt-2" />
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-2">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-3 w-2/3" />
            </div>
            <Skeleton className="h-10 w-full" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!bankInfoComplete) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Yêu cầu rút tiền</CardTitle>
          <CardDescription>
            Gửi yêu cầu rút tiền từ số dư tài khoản
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center p-4 gap-3 text-amber-700 bg-amber-50 rounded-lg">
            <AlertCircle className="h-5 w-5" />
            <p>Vui lòng cập nhật thông tin ngân hàng trước khi yêu cầu rút tiền</p>
          </div>
          <div className="mt-4">
            <Button
              asChild
              size="sm"
              className="gap-2"
            >
              <Link href="/affiliate/profile">
                <Pencil className="h-4 w-4" />
                Cập nhật ngay
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Form rút tiền
  return (
    <Card>
      <CardHeader>
        <CardTitle>Yêu cầu rút tiền</CardTitle>
        <CardDescription>
          Số dư hiện tại: {formatMoney(balance)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Số tiền</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Nhập số tiền muốn rút"
                      value={field.value || ''}
                      onChange={(e) => {
                        const value = e.target.value
                        form.setValue('amount', value === '' ? 0 : Number(value), {
                          shouldValidate: true,
                          shouldDirty: true,
                        })
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                  {minWithdrawalAmount > 0 && (
                    <p className="text-xs text-muted-foreground">
                      Số tiền rút tối thiểu: {formatMoney(minWithdrawalAmount)}
                    </p>
                  )}
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full"
              disabled={
                requestWithdrawalMutation.isPending ||
                balance <= 0 ||
                form.watch('amount') <= 0 ||
                form.watch('amount') < minWithdrawalAmount
              }
            >
              {requestWithdrawalMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Đang xử lý...
                </>
              ) : (
                'Gửi yêu cầu rút tiền'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}