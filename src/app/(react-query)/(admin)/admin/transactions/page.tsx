'use client'

import { getOrders } from '@/actions/order.action'
import { IOrderDetails } from '@/types'
import OrderList from '@/components/orders/order-manager/order-list'
import React, { useEffect, useState } from 'react'
import Loading from '@/components/widgets/loading'

const OrderPage = () => {
  const [orders, setOrders] = useState<IOrderDetails[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders()
        setOrders(data)
      } catch (error) {
        console.error('Error fetching orders:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  if (loading) return <div> <Loading /> </div>

  return (
    <div>
      <OrderList orders={orders} />
    </div>
  )
}

export default OrderPage
