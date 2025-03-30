import { getAllWithdrawalRequests } from '@/actions/collaborator.action';
import WithdrawalsList from '@/components/collaborators/withdrawals/withdrawals-list';
import React from 'react'

const Page = async () => {
    const withdrawalsHistory = await getAllWithdrawalRequests();
    return (
        <div>
            <WithdrawalsList data={withdrawalsHistory} />
        </div>
    )
}

export default Page