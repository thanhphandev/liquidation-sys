"use client";

import { ColumnDef } from "@tanstack/react-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { IWithdrawalRequestDetails } from "@/types";
import { formatDate, formatMoney } from "@/lib/utils";
import { Badge } from "@/components/ui/badge"

const statusConfig = {
    pending: { color: "bg-yellow-100 text-yellow-800", label: "Đang xử lý" },
    completed: { color: "bg-green-100 text-green-800", label: "Hoàn thành" },
    rejected: { color: "bg-red-100 text-red-800", label: "Từ chối" }
}

const WithdrawalsColumn = (
    handleStatusChange: (withdrawal: IWithdrawalRequestDetails, status: 'completed' | 'rejected') => void,
): ColumnDef<IWithdrawalRequestDetails>[] => [
        {
            accessorKey: "userId",
            header: "Mã cộng tác viên",
            cell: ({ row }) => <span>{row.original.userId || 'Không còn thông tin'}</span>,
        },
        {
            accessorKey: "amount",
            header: "Số tiền",
            cell: ({ row }) => <span>{formatMoney(row.original.amount)}</span>,
        },
        {
            accessorKey: "bankInfo.bankName",
            header: "Tên ngân hàng",
            cell: ({ row }) => <span>{row.original.bankInfo.bankName}</span>,
        },
        {
            accessorKey: "bankInfo.accountHolder",
            header: "Chủ tài khoản",
            cell: ({ row }) => <span>{row.original.bankInfo.accountHolder}</span>,
        },
        {
            accessorKey: "bankInfo.accountNumber",
            header: "Số tài khoản",
            cell: ({ row }) => <span>{row.original.bankInfo.accountNumber}</span>,
        },
        {
            accessorKey: "status",
            header: "Trạng thái",
            cell: ({ row }) =>
                <span>
                    <Badge variant="outline" className={statusConfig[row.original.status].color}>
                        {statusConfig[row.original.status].label}
                    </Badge>
                </span>,
        },
        {
            accessorKey: "note",
            header: "Ghi chú",
            cell: ({ row }) => <span>{row.original.note || '-'}</span>,
        },
        {
            accessorKey: "processedBy",
            header: "Người xử lý",
            cell: ({ row }) => <span>{row.original.processedBy ? row.original.processedBy : '-'}</span>,
        },
        {
            accessorKey: "createdAt",
            header: "Thời gian tạo",
            cell: ({ row }) => <span>{row.original.createdAt ? formatDate(row.original.createdAt, true) : '-'}</span>,
        },
        {
            accessorKey: "processedAt",
            header: "Ngày xử lý",
            cell: ({ row }) => <span>{row.original.processedAt ? formatDate(row.original.processedAt, true) : '-'}</span>,
        },
        {
            id: "actions",
            header: "Thao tác",
            cell: ({ row }) => (
                row.original.status === 'pending' && <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                            <MoreVertical size={16} />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem
                            onSelect={() =>
                                handleStatusChange(row.original, 'completed')
                            }
                        >
                           Xác nhận thanh toán
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            onSelect={() =>
                                handleStatusChange(row.original, 'rejected')
                            }
                        >
                           Từ chối thanh toán
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ),
        },
    ];

export default WithdrawalsColumn;
