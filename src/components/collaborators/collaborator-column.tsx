"use client";
import { ColumnDef } from "@tanstack/react-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ICollaboratorDetails } from "@/types";
import Link from "next/link";

const CollaboratorColumn = (
  handleDelete: (collaborator: ICollaboratorDetails) => void,
  handleViewCommisionHistory: (collaborator: ICollaboratorDetails) => void
): ColumnDef<ICollaboratorDetails>[] => [
    {
      accessorKey: "userId.name",
      header: "Tên cộng tác viên",
      cell: ({ row }) => <span>{row.original.userId?.name || 'Không còn thông tin'}</span>,
    },
    {
      accessorKey: "userId.email",
      header: "Email",
      cell: ({ row }) => <span>{row.original.userId?.email || 'Không còn thông tin'}</span>,
    },
    {
      accessorKey: "userId.phone",
      header: "Số điện thoại",
      cell: ({ row }) => <span>{row.original.userId?.phone || 'Không còn thông tin'}</span>,
    },
    {
      accessorKey: "referralCode",
      header: "Mã cộng tác viên",
      cell: ({ row }) => <span>{row.original.referralCode}</span>,
    },
    {
      accessorKey: "comissionRate",
      header: "Tỷ lệ hoa hồng",
      cell: ({ row }) => <span>{row.original.comissionRate}%</span>,
    },
    {
      accessorKey: "totalEarnings",
      header: "Tổng thu nhập",
      cell: ({ row }) => <span>{row.original.totalEarnings}</span>,
    },
    {
      accessorKey: "totalReferrals",
      header: "Tổng số người giới thiệu",
      cell: ({ row }) => <span>{row.original.totalReferrals}</span>,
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
            <DropdownMenuItem
              onSelect={() =>
                handleViewCommisionHistory(row.original)
              }
            >
              Xem lịch sử hoa hồng
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href={`/admin/collaborators/${row.original.userId?._id}/edit`}>
                Chỉnh sửa
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-red-500"
              onSelect={() => handleDelete(row.original)}
            >
              Xóa
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

export default CollaboratorColumn;
