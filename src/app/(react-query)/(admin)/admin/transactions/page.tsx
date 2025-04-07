import OrderList from '@/components/orders/order-manager/order-list'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Danh sách giao dịch',
  description: 'Danh sách giao dịch trong hệ thống',
}

const OrderPage = () => {

  return (
    <div>
      <OrderList />
    </div>
  )
}

export default OrderPage
