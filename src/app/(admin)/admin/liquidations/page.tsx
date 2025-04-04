'use client'

import React, { useEffect, useState } from 'react'
import { getLiquidations } from '@/actions/liquidation.action'
import LiquidationList from '@/components/liquidation/liquidation-list'
import type { ILiquidationDetail  } from '@/types'
import Loading from '@/components/widgets/loading'

const Page = () => {
  const [orders, setOrders] = useState<ILiquidationDetail []>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLiquidations = async () => {
      try {
        const result = await getLiquidations()
        setOrders(result || [])
      } catch (error) {
        console.error('Lỗi khi tải danh sách thanh lý:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchLiquidations()
  }, [])

  if (loading) return <Loading />

  return (
    <div>
      <LiquidationList orders={orders} />
    </div>
  )
}

export default Page
