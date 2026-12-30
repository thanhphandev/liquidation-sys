'use client'

import { OrderInputSchema } from '@/lib/validator'
import type { ICartProduct, IOrderInput, ICustomerInfo } from '@/types'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { DISTRICTS, PROVINCES } from '@/lib/consts'
import type { Province, District } from '@/types'
import { createOrder } from '@/actions/order.action'
import { useCartStore } from '@/stores/cart-store'
import { getProductById } from '@/actions/products.action'
import { getFingerprint } from '@/lib/utils'
import { useReferralCodeStore } from '@/stores/referral-code-store'
import { useCustomerInfoStore } from '@/stores/customer-info-store'

interface CheckoutFormProps {
  cartProducts: ICartProduct[]
  totalPrice: number
}

const CheckoutForm = ({ cartProducts, totalPrice }: CheckoutFormProps) => {
  const [provinces, setProvinces] = useState<Province[]>([])
  const [districts, setDistricts] = useState<District[]>([])
  const { clearCart } = useCartStore();
  const [filteredDistricts, setFilteredDistricts] = useState<District[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const { referralCode } = useReferralCodeStore();
  const { customerInfo, setCustomerInfo, clearCustomerInfo } = useCustomerInfoStore();

  const form = useForm<IOrderInput>({
    resolver: zodResolver(OrderInputSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      province: '',
      district: '',
      address: '',
      note: '',
      referralCode: referralCode || "",
    }
  })

  const watchedProvince = form.watch('province')

  useEffect(() => {
    setProvinces(PROVINCES);
    setDistricts(DISTRICTS);
  }, []);

  useEffect(() => {
    if (customerInfo) {
      const matchedProvince = provinces.find(p => p.name === customerInfo.province);
      const matchedDistrict = districts.find(d => d.name === customerInfo.district);

      form.setValue('name', customerInfo.name || '');
      form.setValue('phone', customerInfo.phone || '');
      form.setValue('email', customerInfo.email || '');
      form.setValue('province', matchedProvince?.code || '');
      form.setValue('district', matchedDistrict?.code || '');
      form.setValue('address', customerInfo.address || '');
    } else {
      form.setValue('name', '');
      form.setValue('phone', '');
      form.setValue('email', '');
      form.setValue('province', '');
      form.setValue('district', '');
      form.setValue('address', '');
      form.setValue('note', '');
    }
  }, [customerInfo, provinces, districts, form]);

  useEffect(() => {
    if (referralCode) {
      form.setValue('referralCode', referralCode);
    } else {
      form.setValue('referralCode', '');
    }
  }, [referralCode, customerInfo, form]);

  useEffect(() => {
    if (watchedProvince) {
      const filtered = districts.filter(district => district.province_code === watchedProvince);
      setFilteredDistricts(filtered);
    } else {
      setFilteredDistricts([])
    }
  }, [watchedProvince, districts]);

  const onSubmit = async (data: IOrderInput) => {
    setIsSubmitting(true)

    try {

      const selectedProvince = provinces.find(p => p.code === data.province);
      const selectedDistrict = districts.find(d => d.code === data.district);

      for (const product of cartProducts) {
        const productData = await getProductById(product._id);
        if (!productData) {
          toast.error(`Sản phẩm "${product.name}" không còn được kinh doanh nữa!.`);
          setIsSubmitting(false);
          return;
        }
        if (productData?.quantity < product.quantity) {
          toast.error(`Sản phẩm "${productData?.name}" chỉ còn ${productData?.quantity} món.`);
          setIsSubmitting(false);
          return;
        }
      }

      const customerInfo = {
        name: data.name,
        phone: data.phone,
        email: data.email,
        province: selectedProvince?.name || '',
        district: selectedDistrict?.name || '',
        address: data.address
      } as ICustomerInfo
      setCustomerInfo(customerInfo);

      const orderData = {
        ...customerInfo,
        referralCode: data.referralCode?.toUpperCase(),
        note: data.note,
      };

      const fingerprint = await getFingerprint();
      const response = await createOrder(orderData, cartProducts, totalPrice, fingerprint);
      if (!response.success) {
        toast.error(response.message || 'Có lỗi xảy ra khi đặt hàng.');
        return;
      }

      toast.success('Đặt hàng thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.');
      router.push(`/order-success`);
      clearCart();

    } catch (error) {
      console.error('Error submitting order:', error);
      toast.error('Có lỗi xảy ra. Vui lòng thử lại sau.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-5 pb-3 border-b border-slate-100">
              Thông Tin Giao Hàng
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                name="referralCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mã giới thiệu (Nếu có)</FormLabel>
                    <FormControl>
                      <Input placeholder="Mã giới thiệu" {...field} />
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
                        placeholder="Ghi chú về đơn hàng, ví dụ: thời gian hay địa điểm giao hàng chi tiết hơn."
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

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full sm:w-auto py-3.5 px-8 bg-rose-600 text-white font-bold rounded-xl hover:bg-rose-700 shadow-md hover:shadow-lg transition-colors flex items-center justify-center cursor-pointer ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Đang xử lý...
                </>
              ) : (
                'Đặt Hàng Ngay'
              )}
            </button>
          </div>
        </form>
      </Form>
    </div>
  )
}

export default CheckoutForm
