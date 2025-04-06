"use client"

import React, { Fragment, useState } from 'react'
import {
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { ChevronDown, CircleX } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { ProductColumn } from './product-column'
import { Input } from '../ui/input';
import { CategoryType } from '@/models/category.model';
import { IProductDetails } from '@/types';
import { deleteProduct } from '@/actions/products.action';
import toast from 'react-hot-toast';
import ConfirmAction from '../widgets/confirm-action';
import ChangeQuantityModal from './change-quantity-modal';

interface ProductTableProps {
  data: IProductDetails[],
  categories: CategoryType[]
}

export function ProductTable({ data, categories }: ProductTableProps) {


  const [modal, setModal] = useState<{
    isOpen: boolean,
    selectedProduct: IProductDetails | null
  }>({
    isOpen: false,
    selectedProduct: null
  });

  const [changeModal, setChangeModal] = useState<
    {
      isOpen: boolean,
      selectedProduct: IProductDetails | null
    }
  >({
    isOpen: false,
    selectedProduct: null
  });

  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState({})
  const [globalFilter, setGlobalFilter] = useState("")


  const handleDelete = async (product: IProductDetails) => {
    setModal({
      isOpen: true,
      selectedProduct: product
    });
  };

  const handleChangeQuantity = async (product: IProductDetails) => {
    setChangeModal({
      isOpen: true,
      selectedProduct: product
    });
  }

  const setIsOpen = (isOpen: boolean) => {
    setModal((modal) => ({
      ...modal,
      isOpen: isOpen
    }))
  }

  const setIsChangeModalOpen = (isOpen: boolean) => {
    setChangeModal((modal) => ({
      ...modal,
      isOpen: isOpen
    }))
  }

  const confirmDelete = async () => {
    try {
      const { selectedProduct } = modal;

      if (!selectedProduct) return;

      const result = await deleteProduct(selectedProduct._id);

      if (!result.success) {
        toast.error(result.message || "Đã xảy ra lỗi");
      }
      toast.success("Sản phẩm đã được xóa thành công");

      setIsOpen(false);

    } catch (error) {
      toast.error("Đã xảy ra lỗi khi xóa sản phẩm");
      console.error(error);
    }
  };

  const table = useReactTable({
    data,
    columns: ProductColumn(handleDelete, handleChangeQuantity),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter,
    },
  })

  const handleSetCategoryFilter = (value: string) => {
    setColumnFilters([
      {
        id: "category",
        value: value
      }
    ])
  }

  const handleSetSubcategoryFilter = (value: string) => {
    setColumnFilters([
      {
        id: "subcategory",
        value: value
      }
    ])
  }
  const getFilterValue = (): string => {
    if (!columnFilters[0]) {
      return ""
    }
    return columnFilters[0].value as string
  }

  return (
    <>
      <div className="w-full">
        <div className="flex items-center py-4 gap-2">
          <Input
            placeholder="Search products..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="max-w-sm"
          />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="ml-auto">
                {getFilterValue() == "" ? `Danh mục` : getFilterValue()} <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {categories.map((category) => {
                return (
                  <Fragment key={category._id}>
                    <DropdownMenuCheckboxItem
                      key={category._id}
                      className="capitalize"
                      checked={getFilterValue() === category.name}
                      onCheckedChange={() => {
                        handleSetCategoryFilter(category.name);
                      }}>
                      {category.name}
                    </DropdownMenuCheckboxItem>
                    {
                      category.subcategories.length > 0
                      &&
                      category.subcategories.map((subcategory) => (
                        <DropdownMenuCheckboxItem
                          key={subcategory._id}
                          className="capitalize pl-12"
                          checked={getFilterValue() === subcategory.name}
                          onCheckedChange={() => {
                            handleSetSubcategoryFilter(subcategory.name);
                          }}>
                          {subcategory.name}
                        </DropdownMenuCheckboxItem>
                      ))
                    }
                  </Fragment>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
          {getFilterValue() != "" &&
            <Button variant={"outline"} onClick={() => setColumnFilters([])}>
              <CircleX size={16} />
            </Button>
          }
        </div>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                      </TableHead>
                    )
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={table.getAllColumns().length} className="h-24 text-center border-t">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <div className="flex items-center justify-between space-x-2 py-4">
          <div className="flex items-center space-x-2">
            <p className="text-sm text-muted-foreground">
              {table.getFilteredSelectedRowModel().rows.length} of{" "}
              {table.getFilteredRowModel().rows.length} row(s) selected.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </Button>
          </div>
        </div>
      </div >

      <ConfirmAction
        isOpen={modal.isOpen}
        setIsOpen={setIsOpen}
        title="Xác nhận xóa {itemName}"
        description="Bạn có chắc chắn muốn xóa {itemName} không?"
        itemName={modal.selectedProduct?.name}
        actionType="delete"
        handleAction={confirmDelete}
      />

      <ChangeQuantityModal
        isOpen={changeModal.isOpen}
        setIsOpen={setIsChangeModalOpen}
        product={changeModal.selectedProduct}
      />
    </>
  )
}
