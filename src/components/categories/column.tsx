"use client";

import { CategoryType } from "@/models/category.model";
import { ColumnDef } from "@tanstack/react-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export const columns = (
  handleEdit: (category: CategoryType) => void,
  handleDelete: (category: CategoryType) => void
): ColumnDef<CategoryType>[] => [
  {
    accessorKey: "name",
    header: "Tên danh mục",
    cell: ({ row }) => <span>{row.getValue("name")}</span>,
  },
  {
    accessorKey: "slug",
    header: "Slug",
    cell: ({ row }) => <span>{row.getValue("slug")}</span>,
  },
  {
    accessorKey: "image_url",
    header: "Ảnh",
    cell: ({ row }) => (
      <Image src={row.getValue("image_url")} width={150} height={150} alt={row.getValue("name")} className="w-10 h-10 object-cover" />
    ),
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
