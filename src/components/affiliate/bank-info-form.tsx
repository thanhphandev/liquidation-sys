'use client'

/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { BankInfoSchema } from '@/lib/validator'
import type { BankInfoType } from '@/types'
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
import { updateBankInfo } from '@/actions/collaborator-profile.action'
import { toast } from 'react-hot-toast'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { CreditCard, User, Search, ChevronDown } from 'lucide-react'
import { useQueryClient } from '@tanstack/react-query'

interface BankOrWallet {
  id: string
  code: string
  name: string
  bin: string
  shortName: string
  logo: string
  type: 'bank' | 'ewallet'
}

interface BankInfoFormProps {
  bankInfo?: BankInfoType
}
export function BankInfoForm({ bankInfo }: BankInfoFormProps) {
  const queryClient = useQueryClient()
  const [isLoading, setIsLoading] = useState(false)
  const [banks, setBanks] = useState<BankOrWallet[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const [selectedOption, setSelectedOption] = useState<BankOrWallet | null>(null)

  const form = useForm<BankInfoType>({
    resolver: zodResolver(BankInfoSchema),
    defaultValues: bankInfo || {
      accountNumber: '',
      bankName: '',
      accountHolder: '',
    },
  })

  useEffect(() => {
    const fetchBanksAndEwallets = async () => {
      try {
        const bankResponse = await fetch('https://api.vietqr.io/v2/banks')
        const bankData = await bankResponse.json()

        if (bankData.code === '00') {
          const allItems = bankData.data as BankOrWallet[]

          setBanks(allItems)

          if (bankInfo?.bankName) {
            const initialBank = allItems.find(
              bank => bank.shortName.toLowerCase() === bankInfo?.bankName.toLowerCase()
            )
            if (initialBank) {
              setSelectedOption(initialBank)
            }
          }
        }
      } catch (error) {
        console.error('Lỗi khi lấy danh sách ngân hàng:', error)
        toast.error('Không thể tải danh sách ngân hàng. Vui lòng thử lại sau.')
      }
    }

    fetchBanksAndEwallets()
  }, [bankInfo])
  
  useEffect(() => {
    if (bankInfo) {
      form.reset(bankInfo)
    }
  }, [bankInfo, form])

  async function onSubmit(data: BankInfoType) {
    setIsLoading(true)
    try {
      if (selectedOption) {
        data.bankName = selectedOption.shortName
      }

      const result = await updateBankInfo(data)
      if (result.success) {
        toast.success(result.message)
        // Invalidate queries to refetch updated data
        queryClient.invalidateQueries({ queryKey: ['collaborator-profile'] })
      } else {
        toast.error(result.message)
      }
    } catch (error) {
      console.log(`Error updating bank info: ${error}`)
      toast.error('Có lỗi xảy ra khi cập nhật thông tin ngân hàng')
    } finally {
      setIsLoading(false)
    }
  }

  const filteredOptions = banks.filter(
    option =>
      option.shortName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      option.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      option.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Chọn ngân hàng
  const handleSelectOption = (option: BankOrWallet) => {
    setSelectedOption(option)
    form.setValue('bankName', option.shortName)
    setShowDropdown(false)
  }

  return (
    <Card className="">
      <CardHeader>
        <CardTitle className="text-xl">Thông tin ngân hàng</CardTitle>
        <CardDescription className="text-blue-500">
          Cập nhật thông tin ngân hàng hoặc ví điện tử để nhận tiền hoa hồng
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Trường chọn ngân hàng/ví điện tử */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Chọn ngân hàng hoặc ví điện tử</label>
              <div className="relative">
                <div
                  className="flex items-center justify-between border border-gray-300 rounded-lg p-3 cursor-pointer"
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  {selectedOption ? (
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedOption.logo}
                        alt={selectedOption.name}
                        className="w-15 h-15 object-contain"
                      />
                      <span>{selectedOption.name}</span>
                    </div>
                  ) : (
                    <span className="text-gray-500">Chọn ngân hàng hoặc ví điện tử</span>
                  )}
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </div>

                {showDropdown && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-72 overflow-y-auto">
                    <div className="sticky top-0 bg-white p-2 border-b">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <input
                          type="text"
                          placeholder="Tìm kiếm..."
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                        />
                      </div>
                    </div>

                    {banks.length > 0 && (
                      <div>
                        <div className="px-3 py-2 bg-gray-100 font-medium">Ngân hàng</div>
                        {filteredOptions
                          .map(bank => (
                            <div
                              key={bank.id}
                              className="flex items-center gap-3 px-3 py-2 hover:bg-blue-50 cursor-pointer"
                              onClick={() => handleSelectOption(bank)}
                            >
                              <img
                                src={bank.logo}
                                alt={bank.name}
                                className="w-10 h-10 object-contain"
                              />
                              <span>{bank.name}</span>
                            </div>
                          ))
                        }
                      </div>
                    )}

                    {filteredOptions.length === 0 && (
                      <div className="px-3 py-4 text-center text-gray-500">
                        Không tìm thấy ngân hàng nào phù hợp
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <FormField
              control={form.control}
              name="bankName"
              render={({ field }) => (
                <FormItem className="hidden">
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="accountNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Số tài khoản</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input placeholder="Nhập số tài khoản" className="pl-10" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="accountHolder"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tên chủ tài khoản</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input placeholder="Nhập tên chủ tài khoản" className="pl-10" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 transition-all"
              disabled={isLoading}
            >
              {isLoading ? 'Đang xử lý...' : 'Cập nhật thông tin'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
