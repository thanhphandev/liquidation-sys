'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate, formatMoney, getStatusStyle } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { getCollaboratorProfile } from '@/actions/collaborator-profile.action';
import { useQuery } from '@tanstack/react-query';

// interface CommissionHistoryProps {
//   history: CommissionHistoryType[];
// }

const CommissionHistory = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  const { data  } = useQuery({
    queryKey: ["collaboratorProfile"],
    queryFn: getCollaboratorProfile
  })
  const history = data ? data.commissionHistory : [];
  // Sort history by date (newest first)
  const sortedHistory = history.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  
  // Calculate total pages
  const totalPages = Math.ceil(sortedHistory.length / itemsPerPage);
  
  // Get current items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedHistory.slice(indexOfFirstItem, indexOfLastItem);
  
  // Navigation functions
  const goToFirstPage = () => setCurrentPage(1);
  const goToPreviousPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const goToNextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const goToLastPage = () => setCurrentPage(totalPages);
  
  const handleItemsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Lịch sử hoa hồng</CardTitle>
      </CardHeader>
      <CardContent>
        <Table className="w-full">
          <TableHeader>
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
            {currentItems.length > 0 ? (
              currentItems.map((record) => {
                const { color, text } = getStatusStyle(record.status);
                return (
                  <TableRow key={record.orderId}>
                    <TableCell className="font-medium">{record.orderId}</TableCell>
                    <TableCell>{record.customerName}</TableCell>
                    <TableCell>{formatMoney(record.orderTotal)}</TableCell>
                    <TableCell>{formatMoney(record.commissionAmount)}</TableCell>
                    <TableCell>{record.commissionRate}%</TableCell>
                    <TableCell>
                      <Badge className={color}>{text}</Badge>
                    </TableCell>
                    <TableCell>{record.note || '-'}</TableCell>
                    <TableCell>{formatDate(record.createdAt)}</TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-4 text-muted-foreground">
                  Chưa có lịch sử hoa hồng
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        
        {/* Pagination Controls */}
        {history.length > 0 && (
          <div className="flex items-center justify-between mt-4">
            {/* Page size selector */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700">Hiển thị</span>
              <select
                className="border rounded p-1 text-sm"
                value={itemsPerPage}
                onChange={handleItemsPerPageChange}
              >
                {[5, 10, 20, 50].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              <span className="text-sm text-gray-700">mục trên mỗi trang</span>
            </div>

            {/* Page navigation */}
            <div className="flex items-center space-x-2">
              <div className="text-sm text-gray-700">
                Trang <strong>{currentPage}</strong> / {totalPages || 1}
              </div>
              <div className="flex space-x-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={goToFirstPage}
                  disabled={currentPage === 1}
                >
                  <ChevronsLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={goToPreviousPage}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages || totalPages === 0}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={goToLastPage}
                  disabled={currentPage === totalPages || totalPages === 0}
                >
                  <ChevronsRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CommissionHistory;
