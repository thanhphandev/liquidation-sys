import React from 'react';
import { ModalAction } from '../widgets/modal-action';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { CommissionHistoryType, ICollaboratorDetails } from '@/types';
import { formatDate, formatMoney } from '@/lib/utils';

interface CommissionHistoryModalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  collaborator: ICollaboratorDetails | null;
}

const CommissionHistoryModal = ({ 
  isOpen, 
  setIsOpen, 
  collaborator 
} : CommissionHistoryModalProps) => {
  if (!collaborator) return null;

  const { commissionHistory, userId } = collaborator;

  return (
    <ModalAction 
      title={`Lịch sử hoa hồng của ${userId.name}`} 
      isOpen={isOpen} 
      setIsOpen={setIsOpen}
    >
      <div className="max-h-[400px] overflow-y-auto">
        {commissionHistory.length === 0 ? (
          <p className="text-center text-gray-500 py-4">
            Chưa có lịch sử hoa hồng
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã đơn hàng</TableHead>
                <TableHead>Tổng đơn hàng</TableHead>
                <TableHead>Hoa hồng</TableHead>
                <TableHead>Tỷ lệ</TableHead>
                <TableHead>Khách hàng</TableHead>
                <TableHead>Ngày</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {commissionHistory.map((entry, index) => (
                <TableRow key={index}>
                  <TableCell>{entry.orderId}</TableCell>
                  <TableCell>
                    {formatMoney(entry.orderTotal)}
                  </TableCell>
                  <TableCell>
                    {formatMoney(entry.commissionAmount)}
                  </TableCell>
                  <TableCell>{entry.commissionRate}%</TableCell>
                  <TableCell>{entry.customerName}</TableCell>
                  <TableCell>
                    {formatDate(entry.createdAt)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </ModalAction>
  );
};

export default CommissionHistoryModal;