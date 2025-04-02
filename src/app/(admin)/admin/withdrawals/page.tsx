import { getAllWithdrawalRequests } from '@/actions/collaborator.action';
import WithdrawalsList from '@/components/collaborators/withdrawals/withdrawals-list';
import type { Metadata } from 'next';
import React from 'react'

export const metadata: Metadata = {
    title: 'Danh sách yêu cầu rút tiền',
    description: 'Danh sách yêu cầu rút tiền của các cộng tác viên',
}

export const dynamic = "force-dynamic"

const Page = async () => {
    const withdrawalsHistory = await getAllWithdrawalRequests();
    return (
        <div>
            <WithdrawalsList data={withdrawalsHistory} />
        </div>
    )
}

export default Page