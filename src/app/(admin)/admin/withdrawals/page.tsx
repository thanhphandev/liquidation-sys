'use client'

import React, { useEffect, useState } from 'react'
import { getAllWithdrawalRequests } from '@/actions/collaborator.action'
import WithdrawalsList from '@/components/collaborators/withdrawals/withdrawals-list'
import type { IWithdrawalRequestDetails } from '@/types'
import Loading from '@/components/widgets/loading'
const Page = () => {
  const [withdrawals, setWithdrawals] = useState<IWithdrawalRequestDetails[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchWithdrawals = async () => {
      try {
        const result = await getAllWithdrawalRequests()
        setWithdrawals(result || [])
      } catch (error) {
        console.error('Lỗi khi tải danh sách rút tiền:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchWithdrawals()
  }, [])

  if (loading) return <Loading />

  return (
    <div>
      <WithdrawalsList data={withdrawals} />
    </div>
  )
}

export default Page
