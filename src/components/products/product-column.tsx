import { ProductType } from "@/models/product.model";
import { ColumnDef } from "@tanstack/react-table";
import { formatMoney } from '@/lib/utils';
import { useRouter } from "next/navigation"; // Thêm useRouter

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Checkbox } from "@/components/ui/checkbox";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { CategoryType } from "@/models/category.model";

export const columns: ColumnDef<ProductType>[] = [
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
    accessorKey: "name",
    header: "Tên",
    cell: ({ row }) => <div className="capitalize">{row.getValue("name")}</div>,
  },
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
    accessorKey: "category",
    header: "Danh mục",
    cell: ({ row }) => {
      const category = row.getValue("category") as any;
      return <div>{category?.name || "Chưa phân loại"}</div>;
    }},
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
        accessorKey: "category",
        header: "Danh mục",
        cell: ({ row }) => {
            const category = row.getValue("category") as CategoryType;
            return <div>{category?.name || "Chưa phân loại"}</div>;
        },
    },
    {
        accessorKey: "priority",
        header: "Ưu tiên",
        cell: ({ row }) => (
            <div>{row.getValue("priority") ? "Ưu tiên" : "Thường"}</div>
        ),
    },
    {
        id: "actions",
        header: "Hành động",
        cell: ({ row }) => {
            const product = row.original;
            const router = useRouter(); // Thêm useRouter()

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => {
              toast.success("Đã Copy ID Sản Phẩm");
              navigator.clipboard.writeText(product._id)
            }}>
              Copy ID
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => console.log("View product", product._id)}>
              Xem chi tiết
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push(`/admin/products/${product._id}/edit`)}>
              Chỉnh sửa
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => console.log("Delete product", product._id)}>
              Xóa
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
