import React  from 'react'
import WithdrawalsList from '@/components/collaborators/withdrawals/withdrawals-list'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Danh sách rút tiền',
  description: 'Danh sách rút tiền trong hệ thống',
}

const Page = () => {

  return (
    <div>
      <WithdrawalsList />
    </div>
  )
}

export default Page
