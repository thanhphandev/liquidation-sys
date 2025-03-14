"use client";
import { ColumnDef } from "@tanstack/react-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CollaboratorType } from "@/models/collaborator.model";

const CollaboratorColumn = (
  handleEdit: (collaborator: CollaboratorType) => void,
  handleDelete: (collaborator: CollaboratorType) => void
): ColumnDef<CollaboratorType>[] => [
  {
    accessorKey: "name",
    header: "Tên cộng tác viên",
    cell: ({ row }) => <span>{row.getValue("name")}</span>,
  },
  {
    accessorKey: "uidCode",
    header: "Mã",
    cell: ({ row }) => <span>{row.getValue("uidCode")}</span>,
  },
  {
    accessorKey: "visitCount",
    header: "Lượt xem",
    cell: ({ row }) => <span>{row.getValue("visitCount")}</span>,
  },
  {
    accessorKey: "orderCount",
    header: "Lượt đặt hàng",
    cell: ({ row }) => <span>{row.getValue("orderCount")}</span>,
  },
  {
    accessorKey: "commissionRate",
    header: "Phần trăm hoa hồng",
    cell: ({ row }) => <span>{row.getValue("commissionRate")}</span>,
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
          <DropdownMenuItem onClick={() => handleEdit(row.original)}>Sửa</DropdownMenuItem>
          <DropdownMenuItem className="text-red-500" onClick={() => handleDelete(row.original)}>
            Xóa
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];

export default CollaboratorColumn;
