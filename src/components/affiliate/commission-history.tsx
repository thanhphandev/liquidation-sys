'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, formatMoney } from "@/lib/utils";
import type { CommissionHistoryType } from "@/types";


interface CommissionHistoryProps {
  history: CommissionHistoryType[];
}

const CommissionHistory = ({ history }: CommissionHistoryProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lịch sử hoa hồng</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Mã đơn hàng</TableHead>
              <TableHead>Khách hàng</TableHead>
              <TableHead>Giá trị đơn</TableHead>
              <TableHead>Hoa hồng</TableHead>
              <TableHead>Tỉ lệ</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Ngày</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {history.length > 0 ? (
              history.map((record, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-medium">{record.orderId}</TableCell>
                  <TableCell>{record.customerName}</TableCell>
                  <TableCell>{formatMoney(record.orderTotal)}</TableCell>
                  <TableCell>{formatMoney(record.commissionAmount)}</TableCell>
                  <TableCell>{record.commissionRate}%</TableCell>
                  <TableCell>{record.status}</TableCell>
                  <TableCell>{formatDate(record.createdAt)}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-4 text-muted-foreground">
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
