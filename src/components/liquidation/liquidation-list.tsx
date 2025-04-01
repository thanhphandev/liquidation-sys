'use client'

import type { ILiquidationDetail } from '@/types'
import React from 'react'
import { useRouter } from 'next/navigation'
import { LiquidationColumn } from './liquidation-column'
import { LiquidationTable } from './liquidation-table'

interface LiquidationListProps {
  orders: ILiquidationDetail[]
}

const LiquidationList = ({ orders }: LiquidationListProps) => {
  const router = useRouter();

  const handleDelete = (order: ILiquidationDetail) => {
    console.log(order)
    alert(order._id)
  }

  const handleEdit = (order: ILiquidationDetail) => {
    alert(order._id)
  }

  const handleViewDetails = (order: ILiquidationDetail) => {
    router.push(`/admin/liquidations/${order._id}`)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Danh sách đơn thanh lí</h1>
      <LiquidationTable data={orders} columns={LiquidationColumn(handleViewDetails, handleDelete, handleEdit)} />
    </div>
  )
}

export default LiquidationList 

