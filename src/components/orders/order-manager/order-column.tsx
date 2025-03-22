'use client'

import { ColumnDef } from "@tanstack/react-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { IOrderDetails } from "@/types";
import { formatMoney, getStatusStyle } from '@/lib/utils';

export const OrderColumn = (
    handleViewDetails: (order: IOrderDetails) => void,
    handleDelete: (order: IOrderDetails) => void,
    handleEdit: (order: IOrderDetails) => void,
): ColumnDef<IOrderDetails>[] => [
        {
            accessorKey: "orderId",
            header: "Mã đơn hàng",
            cell: ({ row }) => <span>{row.getValue("orderId")}</span>,
        },
        {
            accessorKey: "name",
            header: "Tên khách hàng",
            cell: ({ row }) => <span>{row.getValue("name")}</span>
        },
        {
            accessorKey: "phone",
            header: "Số điện thoại",
            cell: ({ row }) => <span>{row.getValue("phone")}</span>
        },
        {
            accessorKey: "referralCode",
            header: "Mã giới thiệu",
            cell: ({ row }) => <span>{row.getValue("referralCode") || "-"}</span>
        },
        {
            accessorKey: "totalPrice",
            header: "Tổng tiền",
            cell: ({ row }) => <span>{formatMoney(row.getValue("totalPrice"))}</span>
        },
        {
            accessorKey: "status",
            header: "Trạng thái",
            cell: ({ row }) => {
                const status = row.getValue("status") as string;
                const { color, text } = getStatusStyle(status);
                return (
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${color}`}>
                        {text}
                    </span>
                );
            }
        },
        {
            id: "actions",
            header: "Thao tác",
            cell: ({ row }) => (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                            <MoreVertical size={16} />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => handleViewDetails(row.original)}>
                            Xem chi tiết
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEdit(row.original)}>
                            Chỉnh sửa
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-500" onClick={() => handleDelete(row.original)}>
                            Xóa
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ),
        }
    ]


