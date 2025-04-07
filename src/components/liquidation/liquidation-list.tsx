'use client'

import type { ILiquidationDetail } from '@/types'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LiquidationColumn } from './liquidation-column'
import { LiquidationTable } from './liquidation-table'
import ConfirmAction from '../widgets/confirm-action'
import { deleteLiquidation, getLiquidations } from '@/actions/liquidation.action'
import toast from 'react-hot-toast'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import Loading from '../widgets/loading';


const LiquidationList = () => {
  const queryClient = useQueryClient();
  const { data, isPending } = useQuery({
    queryKey: ["liquidations"],
    queryFn: getLiquidations
  });

  const [modal, setModal] = useState<{
    isOpen: boolean,
    selectedEntity: ILiquidationDetail | null
  }>({
    isOpen: false,
    selectedEntity: null
  });
  const router = useRouter();

  const handleDelete = (order: ILiquidationDetail) => {
    setModal({
      isOpen: true,
      selectedEntity: order
    })
  }

  const handleViewDetails = (order: ILiquidationDetail) => {
    router.push(`/admin/liquidations/${order._id}`)
  }

  const setIsOpen = (isOpen: boolean) => {
    setModal((modal) => ({
      ...modal,
      isOpen: isOpen
    }))
  }

  const deleteLiquidationMutation = useMutation({
    mutationFn: deleteLiquidation,
    onSuccess: () => {
      toast.success("Sản phẩm thanh lý đã được xóa thành công");
      queryClient.invalidateQueries({ queryKey: ["liquidations"] });
      setIsOpen(false);
    },
    onError: (error: unknown) => {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Đã xảy ra lỗi khi xóa Sản phẩm thanh lý");
      }
    }
  });
  const confirmDelete = async () => {
    try {
      const { selectedEntity } = modal;

      if (!selectedEntity) return;
      deleteLiquidationMutation.mutate(selectedEntity._id);
      setIsOpen(false);

    } catch (error) {
      toast.error("Đã xảy ra lỗi khi xóa sản phẩm");
      console.error(error);
    }
  };
  if(isPending){
    return <Loading />
  }
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Danh sách đơn thanh lí</h1>
      <LiquidationTable data={data || []} columns={LiquidationColumn(handleViewDetails, handleDelete)} />
      <ConfirmAction
        isOpen={modal.isOpen}
        setIsOpen={setIsOpen}
        title="Xác nhận xóa {itemName}"
        description="Bạn có chắc chắn muốn xóa {itemName} không?"
        itemName={modal.selectedEntity?.liquidationId}
        actionType="delete"
        handleAction={confirmDelete}
      />
    </div>
  )
}

export default LiquidationList

