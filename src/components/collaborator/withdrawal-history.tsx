'use client'

import { useState } from "react"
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
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"
import { formatMoney, formatDate } from "@/lib/utils"
import { getCollaboratorProfile } from "@/actions/collaborator-profile.action"
import { useQuery } from "@tanstack/react-query"

// interface WithdrawalHistoryProps {
//   history: WithdrawalRequestType[]
// }

const statusConfig = {
  pending: { color: "bg-yellow-100 text-yellow-800", label: "Đang xử lý" },
  completed: { color: "bg-green-100 text-green-800", label: "Hoàn thành" },
  rejected: { color: "bg-red-100 text-red-800", label: "Từ chối" }
}

export function WithdrawalHistory() {
  const { data: profile } = useQuery({
    queryKey: ["collaboratorProfile"],
    queryFn: getCollaboratorProfile
  });
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(5)
  const history = profile?.withdrawalHistory || []
  // Sort history by date (newest first)
  const historyOrdered = history.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  // Calculate pagination values
  const totalPages = Math.ceil(historyOrdered.length / itemsPerPage)
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = historyOrdered.slice(indexOfFirstItem, indexOfLastItem)

  // Navigation functions
  const goToFirstPage = () => setCurrentPage(1)
  const goToPreviousPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1))
  const goToNextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages))
  const goToLastPage = () => setCurrentPage(totalPages)

  const handleItemsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(Number(e.target.value))
    setCurrentPage(1) // Reset to first page when changing items per page
  }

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
            {currentItems.length > 0 ? (
              currentItems.map((item, idx) => (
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
                <TableCell colSpan={7} className="text-center py-6 text-muted-foreground">
                  Chưa có lịch sử rút tiền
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
  )
}
