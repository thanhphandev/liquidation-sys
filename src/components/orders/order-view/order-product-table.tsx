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
import { Textarea } from '@/components/ui/textarea'
import type { IOrderDetails } from '@/types'
import { formatMoney } from '@/lib/utils'
import { FileText, Edit, Save, X } from 'lucide-react'
import ConfirmAction from '@/components/widgets/confirm-action'
import { toast } from 'react-hot-toast'
// import { updateOrderItems } from '@/actions/order.action'

interface OrderProductTableProps {
    items: IOrderDetails["items"]
    totalPrice: IOrderDetails["totalPrice"]
    orderId: string
    orderStatus: IOrderDetails["status"]
    referralCode?: string
}

const OrderProductTable = ({ items, totalPrice, orderId, orderStatus, referralCode }: OrderProductTableProps) => {
    const [editMode, setEditMode] = useState(false)
    const [editedItems, setEditedItems] = useState<IOrderDetails["items"]>(items)
    const [changeNote, setChangeNote] = useState('')
    const [showConfirmDialog, setShowConfirmDialog] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Calculate new total price based on edited items
    const newTotalPrice = editedItems.reduce((total, item) => total + (item.price * item.quantity), 0)
    const priceChanged = newTotalPrice !== totalPrice

    const handleEditToggle = () => {
        if (editMode) {
            // If canceling edit, reset items to original
            setEditedItems(items)
            setChangeNote('')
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

    const handleSaveChanges = async () => {
        setIsSubmitting(true)
        try {
            const result = {
                success: true,
                message: 'Cập nhật đơn hàng thành công',
            }
            
            if (result.success) {
                toast.success('Cập nhật đơn hàng thành công')
                setEditMode(false)
                // Force refresh to get updated data
                window.location.reload()
            } else {
                toast.error(result.message || 'Cập nhật thất bại')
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
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {editedItems.map((item) => (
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
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {editMode && (
                        <div className="mt-6 border-t pt-4">
                            <h3 className="font-medium mb-2">Ghi chú thay đổi</h3>
                            <Textarea 
                                placeholder="Nhập ghi chú về lý do thay đổi giá/số lượng (tùy chọn)"
                                value={changeNote}
                                onChange={(e) => setChangeNote(e.target.value)}
                                className="mb-4"
                            />
                            <Button 
                                onClick={() => setShowConfirmDialog(true)} 
                                disabled={isSubmitting || (!priceChanged && changeNote === '')}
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
            
            <ConfirmAction
                isOpen={showConfirmDialog}
                setIsOpen={setShowConfirmDialog}
                title="Xác nhận thay đổi đơn hàng"
                description="Các thay đổi về giá và số lượng sẽ ảnh hưởng đến tổng giá trị đơn hàng và hoa hồng cho cộng tác viên (nếu có). Bạn có chắc chắn muốn lưu những thay đổi này?"
                actionType="confirm"
                handleAction={handleSaveChanges}
            />
        </>
    )
}

export default OrderProductTable