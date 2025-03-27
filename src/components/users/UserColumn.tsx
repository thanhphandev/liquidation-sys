"use client";

import { ColumnDef } from "@tanstack/react-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IUser } from "@/types";
import vietnameseOfRole from "@/helpers/vietnameseOfRole";
import Link from "next/link";

const UserColumn = (
  handleDelete: (user: IUser) => void,
): ColumnDef<IUser>[] => [
    {
      accessorKey: "name",
      header: "Tên cộng tác viên",
      cell: ({ row }) => <span>{row.getValue("name")}</span>,
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => <span>{row.getValue("email")}</span>,
    },
    {
      accessorKey: "phone",
      header: "Số điện thoại",
      cell: ({ row }) => <span>{row.getValue("phone")}</span>,
    },
    {
      accessorKey: "role",
      header: "Vai trò",
      cell: ({ row }) => <span>{vietnameseOfRole(row.getValue("role"))}</span>,
    },
    {
      accessorKey: "isBanned",
      header: "Trạng thái",
      cell: ({ row }) => <span>{row.getValue("isBanned") ? "Bị cấm" : "Đang hoạt động"}</span>,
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
            <DropdownMenuItem>
              <Link href={`/admin/users/${row.original._id}/edit`}>
                Chỉnh sửa
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-red-500" onClick={() => handleDelete(row.original)}>
              Xóa
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

export default UserColumn;
