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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { changeQuantityProduct } from '@/actions/products.action'
import toast from 'react-hot-toast'
import { MinusIcon, PlusIcon, ShoppingCartIcon, PackageIcon } from 'lucide-react'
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
  const [transactionType, setTransactionType] = useState<'purchase' | 'sale'>('purchase')

  useEffect(() => {
    if (isOpen) {
      setQuantity(0)
    }
  }, [isOpen])

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value)
    if (!isNaN(value) && value >= 0) {
      setQuantity(value)
    }
  }

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1)
  }

  const decrementQuantity = () => {
    if (quantity > 0) {
      setQuantity(prev => prev - 1)
    }
  }
  const changeQuantityMutation = useMutation({
    mutationFn: ({ productId, quantity, transactionType }: { productId: string; quantity: number; transactionType: 'purchase' | 'sale' }) =>
      changeQuantityProduct(productId, quantity, transactionType),
    onSuccess: () => {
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

    try {
      changeQuantityMutation.mutate({
        productId: product._id,
        quantity,
        transactionType
      })

      setIsOpen(false)
    } catch (error) {
      console.error(error)
      toast.error(`Đã xảy ra lỗi khi ${transactionType === 'sale' ? 'bán' : 'nhập'} sản phẩm`)
    }
  }

  const getTransactionTitle = () => {
    return transactionType === 'sale'
      ? 'Nhập số lượng đã bán'
      : 'Nhập số lượng nhập kho'
  }

  const getDescriptionText = () => {
    return transactionType === 'sale'
      ? `Cập nhật số lượng đã bán cho sản phẩm ${product?.name || ""}`
      : `Cập nhật số lượng nhập kho cho sản phẩm ${product?.name || ""}`
  }

  const getButtonText = () => {
    if (changeQuantityMutation.isPending) return "Đang xử lý..."
    return transactionType === 'sale' ? "Xác nhận bán" : "Xác nhận nhập kho"
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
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
              <div className="flex items-center space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={decrementQuantity}
                  disabled={quantity <= 0}
                >
                  <MinusIcon className="h-4 w-4" />
                </Button>
                <Input
                  id="transactionQuantity"
                  type="number"
                  min={0}
                  value={quantity}
                  onChange={handleQuantityChange}
                  className="flex-1"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={incrementQuantity}
                >
                  <PlusIcon className="h-4 w-4" />
                </Button>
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
              className="bg-blue-500 text-white hover:bg-blue-600"
              disabled={changeQuantityMutation.isPending}
              variant={transactionType === 'sale' ? 'default' : 'secondary'}
            >
              {getButtonText()}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}