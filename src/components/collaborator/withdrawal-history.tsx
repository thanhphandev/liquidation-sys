'use client'

import { WithdrawalRequestType } from "@/types"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatMoney, formatDate } from "@/lib/utils"

interface WithdrawalHistoryProps {
  history: WithdrawalRequestType[]
}

const statusConfig = {
  pending: { color: "bg-yellow-100 text-yellow-800", label: "Đang xử lý" },
  completed: { color: "bg-green-100 text-green-800", label: "Hoàn thành" },
  rejected: { color: "bg-red-100 text-red-800", label: "Từ chối" }
}

export function WithdrawalHistory({ history }: WithdrawalHistoryProps) {
  const historyOrdered = history.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lịch sử rút tiền</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ngày yêu cầu</TableHead>
              <TableHead>Số tiền</TableHead>
              <TableHead>Tài khoản</TableHead>
              <TableHead>Ngân hàng</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Ghi chú</TableHead>
              <TableHead>Ngày xử lý</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {history.length > 0 ? (
              historyOrdered.map((item, idx) => (
                <TableRow key={idx}>
                  <TableCell>{formatDate(item.createdAt, true)}</TableCell>
                  <TableCell>{formatMoney(item.amount)}</TableCell>
                  <TableCell>
                    <div className="font-medium">{item.bankInfo.accountNumber}</div>
                    <div className="text-sm text-gray-500">{item.bankInfo.accountHolder}</div>
                  </TableCell>
                  <TableCell>{item.bankInfo.bankName}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusConfig[item.status].color}>
                      {statusConfig[item.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>{item.note || "-"}</TableCell>
                  <TableCell>
                    {item.processedAt ? formatDate(item.processedAt, true) : "-"}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                  Chưa có lịch sử rút tiền
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
