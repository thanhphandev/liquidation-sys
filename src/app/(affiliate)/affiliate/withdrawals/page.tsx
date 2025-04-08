'use client'

import { WithdrawalForm } from '@/components/collaborator/withdrawal-form'
import { WithdrawalHistory } from '@/components/collaborator/withdrawal-history'
import { useQuery } from '@tanstack/react-query';
import { getCollaboratorProfile } from '@/actions/collaborator-profile.action';

export default function AffiliateWithdrawalsPage() {
  const { data: profile, isPending } = useQuery({
    queryKey: ["collaboratorProfile"],
    queryFn: getCollaboratorProfile
  });

  const bankInfoComplete = !!(profile && profile.bankInfo?.accountNumber &&
    profile.bankInfo?.bankName &&
    profile.bankInfo?.accountHolder);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight">Rút tiền</h2>
        <p className="text-muted-foreground">
          Quản lý việc rút tiền từ tài khoản cộng tác viên của bạn
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <WithdrawalForm isPending={isPending} balance={profile?.balance ?? 0} bankInfoComplete={bankInfoComplete}/>
      </div>

      <div className="mt-6">
        <WithdrawalHistory history={profile?.withdrawalHistory || []}/>
      </div>
    </div>
  )
}
