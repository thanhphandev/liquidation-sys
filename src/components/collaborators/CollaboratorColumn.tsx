"use client";
import { ColumnDef } from "@tanstack/react-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ICollaborator } from "@/types";
import Link from "next/link";

const CollaboratorColumn = (
  handleDelete: (collaborator: ICollaborator) => void,
): ColumnDef<ICollaborator>[] => [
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
      accessorKey: "collaboratorCode",
      header: "Mã cộng tác viên",
      cell: ({ row }) => <span>{row.getValue("collaboratorCode")}</span>,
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
              <Link href={`/admin/collaborators/${row.original._id}/edit`}>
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

export default CollaboratorColumn;
