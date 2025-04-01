'use client'

import type { ILiquidationDetail } from '@/types'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LiquidationColumn } from './liquidation-column'
import { LiquidationTable } from './liquidation-table'
import ConfirmAction from '../widgets/confirm-action'
import { deleteLiquidation } from '@/actions/liquidation.action'
import toast from 'react-hot-toast'

interface LiquidationListProps {
  orders: ILiquidationDetail[]
}

const LiquidationList = ({ orders }: LiquidationListProps) => {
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

  const handleEdit = (order: ILiquidationDetail) => {
    alert(order._id)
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

  const confirmDelete = async () => {
    try {
      const { selectedEntity } = modal;

      if (!selectedEntity) return;

      const result = await deleteLiquidation(selectedEntity._id);

      if (!result.success) {
        toast.error(result.message || "Đã xảy ra lỗi");
      }
      toast.success("Sản phẩm đã được xóa thành công");

      setIsOpen(false);

    } catch (error) {
      toast.error("Đã xảy ra lỗi khi xóa sản phẩm");
      console.error(error);
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Danh sách đơn thanh lí</h1>
      <LiquidationTable data={orders} columns={LiquidationColumn(handleViewDetails, handleDelete, handleEdit)} />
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

