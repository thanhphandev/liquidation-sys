'use client'

import type { IOrderDetails } from '@/types'
import React from 'react'
import { OrderTable } from './order-table'
import { OrderColumn } from './order-column'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { addToBlacklist } from '@/actions/blacklist.action'
import { useQuery } from '@tanstack/react-query'
import { getOrders } from '@/actions/order.action'
import Loading from '@/components/widgets/loading'


const OrderList = () => {
  const { data: orders, isPending } = useQuery({
    queryKey: ["orders"],
    queryFn: getOrders 
  });

  const router = useRouter();

  const handleCopy = (orderId: string) => {
    navigator.clipboard.writeText(orderId)
      .then(() => toast.success("Đã copy mã đơn hàng!"))
      .catch(() => toast.error("Lỗi khi copy"));
  };

  const handleViewDetails = (order: IOrderDetails) => {
    router.push(`/admin/transactions/${order._id}`)
  }

  const handleBanOrder = async (ipAddress: string, fingerprint: string) => {
    try {
      const result = await addToBlacklist(ipAddress, fingerprint)
      if (result.success) {
        toast.success("Đã cấm người tạo đơn hàng này đặt hàng.")
      } else {
        toast.error(result.message || "Có lỗi xảy ra khi cấm đơn hàng này.")
      }
    } catch (error) {
      console.log(`❌ Failed to ban order: `, error)
      toast.error("Có lỗi xảy ra khi cấm đơn hàng này.")
    }
  }

  if(isPending){
    return <Loading />
  }
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Danh sách đơn hàng</h1>
      <OrderTable data={orders || []} columns={OrderColumn(handleViewDetails, handleCopy, handleBanOrder)} />
    </div>
  )
}

export default OrderList
