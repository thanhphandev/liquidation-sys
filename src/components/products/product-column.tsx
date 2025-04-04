import { ColumnDef } from "@tanstack/react-table";
import { formatMoney } from '@/lib/utils';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Checkbox } from "@/components/ui/checkbox";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ICategoryInput, IProductDetails } from "@/types";
import Link from "next/link";
import Image from "next/image";

export const ProductColumn = (
  handleDelete: (product: IProductDetails) => void,
  handleChangeQuantity: (product: IProductDetails) => void,
): ColumnDef<IProductDetails>[] => [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "media",
      header: "Ảnh",
      cell: ({ row }) => {
        const media = row.getValue("media") as string[];
        return (
          <div className="flex items-center gap-2">
            {media.length > 0 ? (
              <Image
                src={media[0]}
                alt="Product"
                className="w-10 h-10 object-cover rounded-md"
                width={40}
                height={40}
                priority
              />
            ) : (
              <div className="w-10 h-10 bg-gray-200 rounded-md" />
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "name",
      header: "Tên",
      cell: ({ row }) => <div className="capitalize">{row.getValue("name")}</div>,
    },
    {
      id: "category",
      accessorKey: "category",
      header: "Danh mục",
      cell: ({ row }) => {
        const category = row.getValue("category") as ICategoryInput[];
        const categoryListName = category.map(e => e.name);
        return <div>{categoryListName.length > 0 ? categoryListName.join(", ") : "Chưa phân loại"}</div>;
      },
      filterFn: (row, _, filterValue) => {
        if (!row.original.category) return false;
        const category = row.getValue("category") as ICategoryInput[];
        // return row.original.category.name == filterValue
        return !!(category.find(e => e.name == filterValue));
      },
    },
    // {
    //   id: "subcategory",
    //   accessorKey: "subcategory",
    //   header: "Danh mục con",
    //   cell: ({ row }) => {
    //     const category = row.getValue("subcategory") as ICategoryInput;
    //     return <div>{category?.name || "Chưa phân loại"}</div>;
    //   },
    //   filterFn: (row, _, filterValue) => {
    //     if (!row.original.subcategory) return false;
    //
    //     return row.original.subcategory.name == filterValue
    //   },
    // },
    {
      accessorKey: "price",
      header: "Giá",
      cell: ({ row }) => {
        const price = parseFloat(row.getValue("price"));
        const formatted = formatMoney(price);
        return <div>{formatted}</div>;
      },
    },
    {
      accessorKey: "quantity",
      header: "SL",
      cell: ({ row }) => <div>{row.getValue("quantity")}</div>,
    },
    {
      accessorKey: "priority",
      header: "Ưu tiên",
      cell: ({ row }) => (
        <div>{row.getValue("priority") ? "Ưu tiên" : "Thường"}</div>
      ),
    },
    {
      accessorKey: "notes",
      header: "Ghi chú",
      cell: ({ row }) => (
        <div>{row.getValue("notes")}</div>
      ),
    },
    {
      id: "actions",
      header: "Hành động",
      cell: ({ row }) => {
        const product = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleChangeQuantity(product)}>
                 Cập nhật số lượng
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href={`/admin/products/${product._id}/edit`}>
                  Chỉnh sửa
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-500" onClick={() => handleDelete(row.original)}>
                Xóa
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
