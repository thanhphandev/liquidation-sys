'use client';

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
import type { CommissionHistoryType } from '@/types';
import { Badge } from '@/components/ui/badge';

interface CommissionHistoryProps {
  history: CommissionHistoryType[];
}

const CommissionHistory = ({ history }: CommissionHistoryProps) => {
  const sortedHistory = history.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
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
            {history.length > 0 ? (
              sortedHistory.map((record) => {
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
                <TableCell colSpan={7} className="text-center py-4 text-muted-foreground">
                  Chưa có lịch sử hoa hồng
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default CommissionHistory;
