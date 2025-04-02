import React, { useState } from 'react';
import { ModalAction } from '../widgets/modal-action';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { ICollaboratorDetails } from '@/types';
import { formatDate, formatMoney, getStatusStyle } from '@/lib/utils';
import { Badge } from '../ui/badge';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  
  if (!collaborator) return null;
  
  const { commissionHistory, userId } = collaborator;
  
  // Calculate pagination
  const totalPages = Math.ceil(commissionHistory.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedHistory = commissionHistory.slice(startIndex, startIndex + itemsPerPage);
  
  // Handle pagination
  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };
  
  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };
  
  // Format total commission
  const totalCommission = commissionHistory.reduce(
    (sum, record) => sum + record.commissionAmount, 
    0
  );

  return (
    <ModalAction 
      title={`Lịch sử hoa hồng của ${userId.name}`} 
      isOpen={isOpen} 
      setIsOpen={setIsOpen}
    >
      {commissionHistory.length > 0 && (
        <div className="mb-4 flex justify-between items-center">
          <div className="text-sm font-medium">
            Tổng số giao dịch: <span className="text-primary">{commissionHistory.length}</span>
          </div>
          <div className="text-sm font-medium">
            Tổng hoa hồng: <span className="text-primary">{formatMoney(totalCommission)}</span>
          </div>
        </div>
      )}
      
      <div className="max-h-[400px] overflow-y-auto rounded-md border">
        {commissionHistory.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            Chưa có lịch sử hoa hồng
          </p>
        ) : (
          <Table>
            <TableHeader className="sticky top-0 bg-background z-10">
              <TableRow>
                <TableHead>Mã đơn hàng</TableHead>
                <TableHead>Khách hàng</TableHead>
                <TableHead>Giá trị đơn</TableHead>
                <TableHead>Hoa hồng</TableHead>
                <TableHead>Tỉ lệ</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead>Ghi chú</TableHead>
                <TableHead>Ngày</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedHistory.map((record) => {
                const { color, text } = getStatusStyle(record.status);
                return (
                  <TableRow 
                    key={record.orderId}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    <TableCell className="font-medium">{record.orderId}</TableCell>
                    <TableCell>{record.customerName}</TableCell>
                    <TableCell>{formatMoney(record.orderTotal)}</TableCell>
                    <TableCell className="font-medium text-primary">{formatMoney(record.commissionAmount)}</TableCell>
                    <TableCell>{record.commissionRate}%</TableCell>
                    <TableCell>
                      <Badge className={color}>{text}</Badge>
                    </TableCell>
                    <TableCell>{record.note || '-'}</TableCell>
                    <TableCell>{formatDate(record.createdAt)}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>
      
      {commissionHistory.length > itemsPerPage && (
        <div className="flex items-center justify-between space-x-2 py-4">
          <div className="text-sm text-muted-foreground">
            Hiển thị <span className="font-medium">{startIndex + 1}</span> đến{" "}
            <span className="font-medium">
              {Math.min(startIndex + itemsPerPage, commissionHistory.length)}
            </span>{" "}
            trong <span className="font-medium">{commissionHistory.length}</span> giao dịch
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              className="inline-flex items-center justify-center rounded-md text-sm font-medium h-8 w-8 border border-input bg-background hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="text-sm">
              Trang {currentPage} / {totalPages}
            </div>
            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="inline-flex items-center justify-center rounded-md text-sm font-medium h-8 w-8 border border-input bg-background hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </ModalAction>
  );
};

export default CommissionHistoryModal;