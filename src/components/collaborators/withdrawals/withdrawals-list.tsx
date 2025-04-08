"use client";

import type { IWithdrawalRequestDetails } from '@/types';
import { useState } from 'react';
import WithdrawalsTable from './withdrawals-table';
import WithdrawalsColumn from './withdrawals-column';
import { WithdrawalStatusModal } from './withdrawal-status-modal';
import { toast } from 'react-hot-toast';
import { getAllWithdrawalRequests, processWithdrawalRequest } from '@/actions/collaborator.action';
import Loading from '@/components/widgets/loading';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';

export default function WithdrawalsList() {
    const queryClient = useQueryClient();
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

    const mutation = useMutation({
        mutationFn: ({
            userId,
            withdrawalId,
            status,
            note
        }: {
            userId: string;
            withdrawalId: string;
            status: 'completed' | 'rejected';
            note?: string;
        }) => processWithdrawalRequest(userId, withdrawalId, status, note),

        onSuccess: (result) => {
            if (result.success) {
                toast.success(result.message);
                queryClient.invalidateQueries({ queryKey: ['withdrawal'] });
            } else {
                toast.error(result.message);
            }
        },

        onError: (error) => {
            console.error('Mutation error:', error);
            toast.error('Có lỗi xảy ra khi xử lý yêu cầu rút tiền');
        }
    });

    const handleProcessRequest = async (
        userId: string,
        withdrawalId: string,
        status: 'completed' | 'rejected',
        note?: string
    ) => {
        mutation.mutate({ userId, withdrawalId, status, note });
    };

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
