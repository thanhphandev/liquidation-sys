"use client"

import React, { useState, useEffect } from 'react'
import { IProductDetails } from '@/types'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { changeQuantityProduct } from '@/actions/products.action'
import toast from 'react-hot-toast'
import { ShoppingCartIcon, PackageIcon, ClipboardIcon, BanknoteIcon } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'

interface QuantityTransactionModalProps {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
  product: IProductDetails | null
}

export default function QuantityTransactionModal({
  isOpen,
  setIsOpen,
  product
}: QuantityTransactionModalProps) {
  const queryClient = useQueryClient()
  const [quantity, setQuantity] = useState<number>(0)
  const [salePrice, setSalePrice] = useState<number>(0)
  const [note, setNote] = useState<string>('')
  const [transactionType, setTransactionType] = useState<'purchase' | 'sale'>('sale')
  const [isPriceEditable, setIsPriceEditable] = useState<boolean>(false)

  useEffect(() => {
    if (isOpen && product) {
      setQuantity(0)
      setSalePrice(product.price || 0)
      setNote('')
      setIsPriceEditable(false)
    }
  }, [isOpen, product])

  const changeQuantityMutation = useMutation({
    mutationFn: ({ 
      productId, 
      quantity, 
      transactionType, 
      note, 
      salePrice 
    }: { 
      productId: string; 
      quantity: number; 
      transactionType: 'purchase' | 'sale';
      note?: string;
      salePrice?: number; 
    }) =>
      changeQuantityProduct(productId, quantity, transactionType, note, salePrice),
    onSuccess: (result) => {
      if(!result.success) {
        toast.error(result.message || "Đã xảy ra lỗi khi cập nhật số lượng sản phẩm")
        return
      }
      toast.success("Số lượng sản phẩm đã được cập nhật thành công");
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
    onError: (error) => {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Đã xảy ra lỗi khi cập nhật số lượng sản phẩm");
      }
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!product?._id) return
    if (quantity <= 0) {
      toast.error("Số lượng phải lớn hơn 0")
      return
    }

    // For sales, ensure we have enough inventory
    if (transactionType === 'sale' && quantity > (product.quantity || 0)) {
      toast.error("Số lượng bán không thể lớn hơn tồn kho")
      return
    }

    // For sales, ensure sale price is set
    if (transactionType === 'sale' && (!salePrice || salePrice <= 0)) {
      toast.error("Giá bán phải lớn hơn 0")
      return
    }

    try {
      const finalSalePrice = transactionType === 'sale' ? salePrice : undefined;
      const finalNote = transactionType === 'sale' || note.trim() !== '' ? note : undefined;

      changeQuantityMutation.mutate({
        productId: product._id,
        quantity,
        transactionType,
        note: finalNote,
        salePrice: finalSalePrice
      })

      setIsOpen(false)
    } catch (error) {
      console.error(error)
      toast.error(`Đã xảy ra lỗi khi ${transactionType === 'sale' ? 'bán' : 'nhập'} sản phẩm`)
    }
  }

  const getTransactionTitle = () => {
    return transactionType === 'sale'
      ? 'Bán hàng offline'
      : 'Nhập kho sản phẩm'
  }

  const getDescriptionText = () => {
    return transactionType === 'sale'
      ? `Tạo giao dịch bán offline cho sản phẩm ${product?.name || ""}`
      : `Cập nhật số lượng nhập kho cho sản phẩm ${product?.name || ""}`
  }

  const getButtonText = () => {
    if (changeQuantityMutation.isPending) return "Đang xử lý..."
    return transactionType === 'sale' ? "Xác nhận bán hàng" : "Xác nhận nhập kho"
  }

  // Calculate total amount
  const getTotalAmount = () => {
    return quantity * salePrice;
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{getTransactionTitle()}</DialogTitle>
          <DialogDescription>
            {getDescriptionText()}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-3">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="productName">Tên sản phẩm</Label>
              <Input
                id="productName"
                value={product?.name || ""}
                disabled
                className="bg-muted"
              />
            </div>

            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="currentQuantity">Số lượng tồn kho</Label>
              <Input
                id="currentQuantity"
                value={product?.quantity || 0}
                disabled
                className="bg-muted"
              />
            </div>

            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="transactionType">Loại giao dịch</Label>
              <Select
                value={transactionType}
                onValueChange={(value) => setTransactionType(value as 'purchase' | 'sale')}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Chọn loại giao dịch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="purchase">
                    <div className="flex items-center">
                      <PackageIcon className="mr-2 h-4 w-4" />
                      <span>Nhập hàng</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="sale">
                    <div className="flex items-center">
                      <ShoppingCartIcon className="mr-2 h-4 w-4" />
                      <span>Bán hàng</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="transactionQuantity">
                {transactionType === 'sale' ? 'Số lượng bán' : 'Số lượng nhập'}
              </Label>
              <Input
                id="transactionQuantity"
                type="number"
                min={1}
                value={quantity || ''}
                onChange={event => {
                  if (event.target.value === "") {
                    setQuantity(0);
                  } else {
                    setQuantity(parseInt(event.target.value));
                  }
                }}
              />
            </div>

            {transactionType === 'sale' && (
              <>
                <div className="flex flex-col space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="salePrice">Giá bán</Label>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setIsPriceEditable(!isPriceEditable)}
                      className="h-8 px-2 text-xs"
                    >
                      {isPriceEditable ? "Dùng giá mặc định" : "Thay đổi giá"}
                    </Button>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BanknoteIcon className="h-4 w-4 text-muted-foreground" />
                    <Input
                      id="salePrice"
                      type="number"
                      min={0}
                      value={salePrice || ''}
                      disabled={!isPriceEditable}
                      className={!isPriceEditable ? "bg-muted" : ""}
                      onChange={event => {
                        if (event.target.value === "") {
                          setSalePrice(0);
                        } else {
                          setSalePrice(parseFloat(event.target.value));
                        }
                      }}
                    />
                  </div>
                </div>

                {quantity > 0 && salePrice > 0 && (
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="totalAmount">Tổng tiền</Label>
                    <div className="flex items-center space-x-2">
                      <Input
                        id="totalAmount"
                        value={`${getTotalAmount().toLocaleString('vi-VN')} đ`}
                        disabled
                        className="bg-muted font-medium text-right"
                      />
                    </div>
                  </div>
                )}
              </>
            )}

            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="note">Ghi chú</Label>
              <div className="flex items-center space-x-2">
                <ClipboardIcon className="h-4 w-4 text-muted-foreground" />
                <Textarea
                  id="note"
                  placeholder={transactionType === 'sale' ? "Thông tin khách hàng, lý do thay đổi giá..." : "Lý do nhập hàng, nguồn gốc..."}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="min-h-[80px]"
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              className='bg-red-500 hover:bg-red-600 text-white'
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              disabled={changeQuantityMutation.isPending}
            >
              Hủy
            </Button>
            <Button
              type="submit"
              className={transactionType === 'sale' 
                ? "bg-green-600 hover:bg-green-700 text-white" 
                : "bg-blue-500 hover:bg-blue-600 text-white"}
              disabled={changeQuantityMutation.isPending}
            >
              {getButtonText()}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}