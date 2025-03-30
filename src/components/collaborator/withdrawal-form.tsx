'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { WithdrawalRequestSchema } from '@/lib/validator'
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
import { Textarea } from '@/components/ui/textarea'
import { requestWithdrawal } from '@/actions/collaborator-profile.action'
import { toast } from 'react-hot-toast'
import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { formatMoney } from '@/lib/utils'
import { AlertCircle } from 'lucide-react'

interface WithdrawalFormProps {
  balance: number
  bankInfoComplete: boolean
}

export function WithdrawalForm({ balance, bankInfoComplete }: WithdrawalFormProps) {
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<IWithdrawalRequestInput>({
    resolver: zodResolver(WithdrawalRequestSchema),
    defaultValues: {
      amount: 0,
      note: '',
    },
  })

  async function onSubmit(data: IWithdrawalRequestInput) {
    if (data.amount > balance) {
      return toast.error('Số dư không đủ để thực hiện yêu cầu')
    }

    setIsLoading(true)
    try {
      const result = await requestWithdrawal(data)
      if (result.success) {
        toast.success(result.message)
        form.reset()
      } else {
        toast.error(result.message)
      }
    } catch (error) {
      toast.error('Có lỗi xảy ra khi gửi yêu cầu rút tiền')
    } finally {
      setIsLoading(false)
    }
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
        </CardContent>
      </Card>
    )
  }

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
                      {...field}
                      onChange={(e) => {
                        const value = e.target.value.trim() === "" ? 0 : Math.max(0, Number(e.target.value))
                        field.onChange(value)
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="note"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ghi chú (không bắt buộc)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Nhập ghi chú cho yêu cầu rút tiền"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading || balance <= 0}>
              {isLoading ? 'Đang xử lý...' : 'Gửi yêu cầu rút tiền'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
