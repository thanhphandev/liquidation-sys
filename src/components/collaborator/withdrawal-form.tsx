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
import { getCollaboratorProfile, requestWithdrawal } from '@/actions/collaborator-profile.action'
import { toast } from 'react-hot-toast'
import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { formatMoney } from '@/lib/utils'
import { AlertCircle } from 'lucide-react'
import useSettingsStore from '@/stores/settings-store'
import { useForm } from 'react-hook-form'
import { useQuery } from '@tanstack/react-query'

// interface WithdrawalFormProps {
//   balance: number
//   bankInfoComplete: boolean
// }

export function WithdrawalForm() {
  const { data: profile } = useQuery({
    queryKey: ["collaboratorProfile"],
    queryFn: getCollaboratorProfile
  });

  const balance= profile?.balance || 0
  const bankInfoComplete = profile && profile.bankInfo?.accountNumber && 
                     profile.bankInfo?.bankName && 
                     profile.bankInfo?.accountHolder
 const [isLoading, setIsLoading] = useState(false)
  const { settings } = useSettingsStore()
  const minWithdrawalAmount = settings?.minPaymentAmount || 0
  
  const form = useForm<IWithdrawalRequestInput>({
    defaultValues: {
      amount: 0
    }
  })

  async function onSubmit(data: IWithdrawalRequestInput) {
    if (data.amount > balance) {
      return toast.error('Số dư không đủ để thực hiện yêu cầu')
    }

    if (data.amount < minWithdrawalAmount) {
      return toast.error(`Số tiền rút tối thiểu là ${formatMoney(minWithdrawalAmount)}`)
    }

    setIsLoading(true)
    try {
      const result = await requestWithdrawal(data.amount)
      if (result.success) {
        toast.success(result.message)
        form.reset()
      } else {
        toast.error(result.message)
      }
    } catch (error) {
      console.log(`Error requesting withdrawal: ${error}`)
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
              disabled={isLoading || balance <= 0 || form.watch('amount') < minWithdrawalAmount}
            >
              {isLoading ? 'Đang xử lý...' : 'Gửi yêu cầu rút tiền'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
