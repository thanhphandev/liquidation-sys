"use client";

import type { IWithdrawalRequestDetails } from '@/types';
import { useState } from 'react';
import WithdrawalsTable from './withdrawals-table';
import WithdrawalsColumn from './withdrawals-column';
import { WithdrawalStatusModal } from './withdrawal-status-modal';
import { toast } from 'react-hot-toast';
import { getAllWithdrawalRequests, processWithdrawalRequest } from '@/actions/collaborator.action';
import { useQuery } from '@tanstack/react-query';
import Loading from '@/components/widgets/loading';


export default function WithdrawalsList() {

    const { data, isPending } = useQuery({
      queryKey: ["withdrawal"],
      queryFn: getAllWithdrawalRequests
    });

    const [selectedWithdrawal, setSelectedWithdrawal] = useState<IWithdrawalRequestDetails | null>(null);
    const [withdrawalStatusModalOpen, setWithdrawalStatusModalOpen] = useState(false);
    const [statusStyle, setStatusStyle] = useState<'completed' | 'rejected'>('completed');

    function handleChangeStatus(withdrawal: IWithdrawalRequestDetails, status: 'completed' | 'rejected'): void {
        setSelectedWithdrawal(withdrawal);
        setWithdrawalStatusModalOpen(true);
        setStatusStyle(status);
    }

    const handleProcessRequest = async (userId: string, withdrawalId: string, status: 'completed' | 'rejected', note?: string) => {
        try {
            const result = await processWithdrawalRequest(
                userId,
                withdrawalId,
                status,
                note);
            if (result.success) {
                toast.success(result.message);
            }
            else {
                toast.error(result.message);
            }

        } catch (error) {
            console.log(`Error processing request: ${error}`);
            toast.error('Có lỗi xảy ra khi xử lý yêu cầu rút tiền');
        }
    }
    if(isPending){
        return <Loading />
    }

    return (
        <>
            <div className="flex justify-between mb-4">
                <h1 className="text-2xl font-bold">Quản lý rút tiền hệ thống</h1>
            </div>
            <WithdrawalsTable
                columns={WithdrawalsColumn(handleChangeStatus)}
                data={data || []}
            />

            {/* Modal xác nhận trạng thái rút tiền */}
            {selectedWithdrawal && <WithdrawalStatusModal
                isOpen={withdrawalStatusModalOpen}
                onClose={() => setWithdrawalStatusModalOpen(false)}
                onConfirm={async (status, note) => {
                    await handleProcessRequest(selectedWithdrawal.userId, selectedWithdrawal._id, status, note);
                }}
                currentStatus={selectedWithdrawal.status}
                statusType={statusStyle}
            />}
        </>
    );
}
