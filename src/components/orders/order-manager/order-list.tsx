'use client'

import type { IOrderDetails } from '@/types'
import React from 'react'
import { OrderTable } from './order-table'
import { OrderColumn } from './order-column'
import { useRouter } from 'next/navigation'

interface OrderListProps {
  orders: IOrderDetails[]
}

const OrderList = ({ orders }: OrderListProps) => {
  const router = useRouter();

  const handleDelete = (order: IOrderDetails) => {
    console.log(order)
    alert(order._id)
  }

  const handleEdit = (order: IOrderDetails) => {
    alert(order._id)
  }

  const handleViewDetails = (order: IOrderDetails) => {
    router.push(`/admin/transactions/${order._id}`)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Danh sách đơn hàng</h1>
      <OrderTable data={orders} columns={OrderColumn(handleViewDetails, handleDelete, handleEdit)} />
    </div>
  )
}

export default OrderList