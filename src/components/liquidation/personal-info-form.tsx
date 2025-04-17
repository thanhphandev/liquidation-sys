'use client'

import type { District, ILiquidationInfo, Province } from '@/types'
import React, { useEffect, useState } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useCustomerInfoStore } from '@/stores/customer-info-store'

interface PersonalInfoFormProps {
  form: UseFormReturn<ILiquidationInfo>;
  districts: District[],
  provinces: Province[],
  isSubmitting: boolean
}

export default function PersonalInfoForm({ form, districts, provinces }: PersonalInfoFormProps) {
  const [filteredDistricts, setFilteredDistricts] = useState<District[]>([])
  const { customerInfo, clearCustomerInfo } = useCustomerInfoStore();
  const watchedProvince = form.watch('province')
  useEffect(() => {
    if (customerInfo) {
      const matchedProvince = provinces.find(p => p.name === customerInfo.province)
      const matchedDistrict = districts.find(d => d.name === customerInfo.district)

      form.setValue('name', customerInfo.name)
      form.setValue('email', customerInfo.email || '')
      form.setValue('phone', customerInfo.phone)
      form.setValue('province', matchedProvince?.code || '') // set code
      form.setValue('district', matchedDistrict?.code || '') // set code
      form.setValue('address', customerInfo.address)
    }
  }, [customerInfo, form, provinces, districts])

  useEffect(() => {
    if (watchedProvince) {
      const filtered = districts.filter(d => d.province_code === watchedProvince)
      setFilteredDistricts(filtered)
    } else {
      setFilteredDistricts([])
    }
  }, [watchedProvince, districts])

  return (
    <div className="max-w-4xl mx-auto w-full md:flex-1">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Thông Tin Thanh Lý</h2>

        <div className="flex flex-col gap-4 md:grid md:grid-cols-2 md:gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Họ và Tên *</FormLabel>
                <FormControl>
                  <Input placeholder="Nhập họ và tên" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Số Điện Thoại *</FormLabel>
                <FormControl>
                  <Input placeholder="Nhập số điện thoại" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Nhập email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="province"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tỉnh/Thành Phố *</FormLabel>
                <FormControl>
                  <select
                    {...field}
                    onChange={(e) => field.onChange(e.target.value)}
                    value={field.value}
                    className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="" disabled>
                      Chọn Tỉnh/Thành Phố
                    </option>
                    {provinces.map((province) => (
                      <option key={province.code} value={province.code}>
                        {province.name}
                      </option>
                    ))}
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="district"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Quận/Huyện *</FormLabel>
                <FormControl>
                  <select
                    {...field}
                    onChange={(e) => field.onChange(e.target.value)}
                    value={field.value}
                    disabled={!watchedProvince}
                    className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="" disabled>
                      Chọn Quận/Huyện
                    </option>
                    {filteredDistricts.map((district) => (
                      <option key={district.code} value={district.code}>
                        {district.name}
                      </option>
                    ))}
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem className="col-span-2">
                <FormLabel>Địa Chỉ Chi Tiết </FormLabel>
                <FormControl>
                  <Input placeholder="Nhập địa chỉ chi tiết" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="note"
            render={({ field }) => (
              <FormItem className="col-span-2">
                <FormLabel>Ghi Chú</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Ghi chú chi tiết thêm thông tin"
                    className="min-h-[100px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        {customerInfo && (
          <div className="mt-6 bg-green-50 border border-green-300 text-green-800 p-4 rounded-lg text-sm flex items-center justify-between">
            <span>Đã lưu thông tin. Bạn có thể xoá để cập nhật lại.</span>
            <button
              onClick={clearCustomerInfo}
              className="text-red-600 hover:underline ml-4 whitespace-nowrap"
              type="button"
            >
              Xoá
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
