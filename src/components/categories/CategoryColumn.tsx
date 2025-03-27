"use client";

/* eslint-disable @next/next/no-img-element */

import { CategoryType } from "@/models/category.model";
import { ColumnDef } from "@tanstack/react-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  MoreVertical,
  CornerDownRight,
  // ChevronRight,
  // ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import imageUrlOrDefault from "@/helpers/imageUrlOrDeafault";

export const columns = (
  handleEdit: (category: CategoryType) => void,
  // handleAddSubcategory: (category: CategoryType) => void,
  handleDelete: (category: CategoryType) => void
): ColumnDef<CategoryType>[] => [
    {
      accessorKey: "name",
      header: "Tên danh mục",
      cell: ({ row }) => (
        <>
          <span className="flex flex-row gap-1.5">
            {row.original.has_parent &&
              <CornerDownRight size={16} />
            }
            {row.getValue("name")}
          </span>
        </>
      ),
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
        <img src={imageUrlOrDefault(row.getValue("image_url"))} alt={row.getValue("name")} className="w-10 h-10 object-cover" />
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
            {/*
              row.original.has_parent ||
              <DropdownMenuItem onClick={() => handleAddSubcategory(row.original)}>
                Thêm danh mục con
              </DropdownMenuItem>
            */}
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
    // {
    //   id: "subcatgory",
    //   header: "Danh mục con",
    //   cell: ({ row }) => (
    //     (row.original.has_parent || row.original.subcategories.length == 0)
    //     ||
    //     <Button variant={"outline"} onClick={row.getToggleExpandedHandler()}>
    //       Danh mục con
    //       {row.getIsExpanded()
    //         ?
    //         <ChevronDown size={16} />
    //         :
    //         <ChevronRight size={16} />
    //       }
    //     </Button>
    //   ),
    // },
  ];
