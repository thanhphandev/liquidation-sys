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
import { changeQuantityProduct } from '@/actions/products.action'
import toast from 'react-hot-toast'
import { MinusIcon, PlusIcon } from 'lucide-react'
import { formatMoney } from '@/lib/utils'

interface ChangeQuantityModalProps {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
  product: IProductDetails | null
}

export default function ChangeQuantityModal({
  isOpen,
  setIsOpen,
  product
}: ChangeQuantityModalProps) {
  const [quantity, setQuantity] = useState<number>(0)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  useEffect(() => {
    if (product) {
      setQuantity(product.quantity || 0)
    }
  }, [product])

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!product?._id) return

    try {
      setIsLoading(true)
      const result = await changeQuantityProduct(product._id, quantity)
      
      if (!result.success) {
        toast.error(result.message || "Đã xảy ra lỗi khi cập nhật số lượng")
        return
      }
      
      toast.success("Cập nhật số lượng thành công")
      setIsOpen(false)
    } catch (error) {
      console.error(error)
      toast.error("Đã xảy ra lỗi khi cập nhật số lượng")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Thay đổi số lượng sản phẩm</DialogTitle>
          <DialogDescription>
            Cập nhật số lượng cho sản phẩm {product?.name || ""}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="space-y-2">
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
              <Label htmlFor="currentQuantity">Số lượng hiện tại</Label>
              <Input
                id="currentQuantity"
                value={product?.quantity || 0}
                disabled
                className="bg-muted"
              />
            </div>
            
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="newQuantity">Số lượng mới</Label>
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
                  id="newQuantity"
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
            
            {product && (
              <div className="pt-2 text-sm text-muted-foreground">
                <p>Giá: {formatMoney(product.price)}</p>
              </div>
            )}
          </div>
          
          <DialogFooter>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setIsOpen(false)}
              disabled={isLoading}
            >
              Hủy
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Đang cập nhật..." : "Cập nhật"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}