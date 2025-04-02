'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { IOrderDetails } from '@/types'
import { formatMoney } from '@/lib/utils'
import { FileText, Edit, Save, X, Trash2 } from 'lucide-react'
import ConfirmAction from '@/components/widgets/confirm-action'
import { toast } from 'react-hot-toast'
import { updateOrderItems } from '@/actions/order.action'
import { getProductById } from '@/actions/products.action'

interface OrderProductTableProps {
    order: IOrderDetails
}

const OrderProductTable = ({ order }: OrderProductTableProps) => {
    const { _id , items, totalPrice, status: orderStatus } = order;
    const [editMode, setEditMode] = useState(false)
    const [editedItems, setEditedItems] = useState<IOrderDetails["items"]>(items)
    const [showConfirmDialog, setShowConfirmDialog] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [itemToRemove, setItemToRemove] = useState<string | null>(null)
    const [showRemoveConfirm, setShowRemoveConfirm] = useState(false)

    const newTotalPrice = editedItems.reduce((total, item) => total + (item.price * item.quantity), 0)
    const priceChanged = newTotalPrice !== totalPrice

    const handleEditToggle = () => {
        if (editMode) {
            setEditedItems(items)
        }
        setEditMode(!editMode)
    }

    const handlePriceChange = (id: string, value: string) => {
        const numValue = parseFloat(value) || 0
        setEditedItems(editedItems.map(item =>
            item._id.toString() === id ? { ...item, price: numValue } : item
        ))
    }

    const handleQuantityChange = (id: string, value: string) => {
        const numValue = parseInt(value) || 1
        setEditedItems(editedItems.map(item =>
            item._id.toString() === id ? { ...item, quantity: numValue } : item
        ))
    }

    const handleRemoveItem = (id: string) => {
        setItemToRemove(id)
        setShowRemoveConfirm(true)
    }

    const confirmRemoveItem = () => {
        if (!itemToRemove) return

        setEditedItems(editedItems.filter(item => item._id.toString() !== itemToRemove))
        setShowRemoveConfirm(false)
        setItemToRemove(null)

        toast.success('Đã xóa sản phẩm khỏi đơn hàng')
    }

    const handleSaveChanges = async () => {
        setIsSubmitting(true)
        try {
            for (const product of editedItems) {
                const productData = await getProductById(product._id);
                if (!productData || productData?.quantity < product.quantity) {
                    toast.error(`Sản phẩm "${productData?.name || 'Không tồn tại'}" chỉ còn ${productData?.quantity || 0} món.`);
                    setIsSubmitting(false);
                    return;
                }
            }
            const result = await updateOrderItems(_id, editedItems)

            if (result && result.success) {
                toast.success(result.message)
                setEditMode(false)
            } else {
                toast.error(result?.message)
            }
        } catch (error) {
            toast.error('Có lỗi xảy ra khi cập nhật đơn hàng')
            console.error(error)
        } finally {
            setIsSubmitting(false)
            setShowConfirmDialog(false)
        }
    }

    // Don't allow editing completed or cancelled orders
    const canEdit = !['completed', 'cancelled'].includes(orderStatus)

    // Check if all items would be removed
    const hasNoItems = editedItems.length === 0
    const hasItemsChanged = JSON.stringify(items) !== JSON.stringify(editedItems)
    const showSaveButton = editMode && (priceChanged || hasItemsChanged)

    return (
        <>
            <Card className="md:col-span-3">
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Thông tin sản phẩm</CardTitle>
                    {canEdit && (
                        <Button
                            variant={editMode ? "destructive" : "default"}
                            onClick={handleEditToggle}
                            disabled={isSubmitting}
                        >
                            {editMode ? (
                                <>
                                    <X className="mr-2 h-4 w-4" />
                                    Hủy
                                </>
                            ) : (
                                <>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Chỉnh sửa
                                </>
                            )}
                        </Button>
                    )}
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-12">Hình ảnh</TableHead>
                                    <TableHead>Sản phẩm</TableHead>
                                    <TableHead className="text-right">Giá</TableHead>
                                    <TableHead className="text-right">Số lượng</TableHead>
                                    <TableHead className="text-right">Thành tiền</TableHead>
                                    {editMode && <TableHead className="w-12"></TableHead>}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {editedItems.length > 0 ? (
                                    editedItems.map((item) => (
                                        <TableRow key={item._id.toString()}>
                                            <TableCell>
                                                {item.image ? (
                                                    <Image
                                                        src={item.image}
                                                        alt={item.name}
                                                        width={60}
                                                        height={60}
                                                        className="w-12 h-12 object-cover rounded-md"
                                                    />
                                                ) : (
                                                    <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center">
                                                        <FileText size={16} className="text-gray-500" />
                                                    </div>
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <div>
                                                    <p className="font-medium">{item.name}</p>
                                                    <p className="text-sm text-gray-500">{item.slug}</p>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                {editMode ? (
                                                    <Input
                                                        type="number"
                                                        value={item.price}
                                                        min={0}
                                                        onChange={(e) => handlePriceChange(item._id.toString(), e.target.value)}
                                                        className="w-24 ml-auto"
                                                    />
                                                ) : (
                                                    formatMoney(item.price)
                                                )}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                {editMode ? (
                                                    <Input
                                                        type="number"
                                                        value={item.quantity}
                                                        min={1}
                                                        onChange={(e) => handleQuantityChange(item._id.toString(), e.target.value)}
                                                        className="w-20 ml-auto"
                                                    />
                                                ) : (
                                                    item.quantity
                                                )}
                                            </TableCell>
                                            <TableCell className="text-right font-medium">
                                                {formatMoney(item.price * item.quantity)}
                                            </TableCell>
                                            {editMode && (
                                                <TableCell>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                                        onClick={() => handleRemoveItem(item._id.toString())}
                                                    >
                                                        <Trash2 size={16} />
                                                    </Button>
                                                </TableCell>
                                            )}
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={editMode ? 6 : 5} className="text-center py-4 text-gray-500">
                                            Không có sản phẩm nào trong đơn hàng
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {editMode && (
                        <div className="mt-6 border-t pt-4">
                            {hasNoItems && (
                                <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md text-yellow-700">
                                    <p>Cảnh báo: Đơn hàng không có sản phẩm nào. Bạn có chắc chắn muốn lưu đơn hàng trống?</p>
                                </div>
                            )}
                            <Button
                                onClick={() => setShowConfirmDialog(true)}
                                disabled={isSubmitting || !showSaveButton}
                                className="ml-auto"
                            >
                                <Save className="mr-2 h-4 w-4" />
                                Lưu thay đổi
                            </Button>
                        </div>
                    )}

                    <div className="mt-6 flex justify-end">
                        <div className="w-full md:w-64 space-y-2">
                            <div className="flex justify-between items-center text-base">
                                <span className='font-bold'>Tổng giá trị đơn:</span>
                                <span className={`font-bold text-xl ${priceChanged ? 'line-through text-gray-500' : 'text-red-500'}`}>
                                    {formatMoney(totalPrice)}
                                </span>
                            </div>

                            {priceChanged && (
                                <div className="flex justify-between items-center text-base">
                                    <span className='font-bold'>Giá trị sau điều chỉnh:</span>
                                    <span className="font-bold text-xl text-red-500">{formatMoney(newTotalPrice)}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Confirm save changes dialog */}
            <ConfirmAction
                isOpen={showConfirmDialog}
                setIsOpen={setShowConfirmDialog}
                title="Xác nhận thay đổi đơn hàng"
                description={
                    hasNoItems
                        ? "Đơn hàng này sẽ không có sản phẩm nào. Bạn có chắc chắn muốn tiếp tục?"
                        : "Các thay đổi về giá, số lượng và sản phẩm sẽ ảnh hưởng đến tổng giá trị đơn hàng và hoa hồng cho cộng tác viên (nếu có). Bạn có chắc chắn muốn lưu những thay đổi này?"
                }
                actionType="confirm"
                handleAction={handleSaveChanges}
            />

            {/* Confirm remove item dialog */}
            <ConfirmAction
                isOpen={showRemoveConfirm}
                setIsOpen={setShowRemoveConfirm}
                title="Xác nhận xóa sản phẩm"
                description="Bạn có chắc chắn muốn xóa sản phẩm này khỏi đơn hàng? Hành động này sẽ làm thay đổi tổng giá trị đơn hàng."
                actionType="delete"
                handleAction={confirmRemoveItem}
            />
        </>
    )
}

export default OrderProductTable
