import React  from 'react'
import LiquidationList from '@/components/liquidation/liquidation-list'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Danh sách sản phẩm thanh lý',
  description: 'Danh sách sản phẩm thanh lý trong hệ thống',
}

const Page = () => {
  return (
    <div>
      <LiquidationList />
    </div>
  )
}

export default Page
