'use client'

import type { IOrderDetails } from '@/types'
import React, { useState } from 'react'
import { formatDate, getStatusStyle } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
    Button
} from '@/components/ui/button'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import {
    Badge,
} from '@/components/ui/badge'
import { Copy, Check, Truck, Calendar, MapPin, Phone, Mail, User, FileText, Fingerprint, Info } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { updateOrderStatus } from '@/actions/order.action'
import OrderProductTable from './order-product-table'
import ConfirmAction from '@/components/widgets/confirm-action'
import Link from 'next/link'

interface OrderDetailsProps {
    order: IOrderDetails
}

const OrderDetails = ({ order }: OrderDetailsProps) => {
    const [isCopied, setIsCopied] = useState<{ [key: string]: boolean }>({})
    const [status, setStatus] = useState<IOrderDetails["status"]>(order.status)
    const [isUpdating, setIsUpdating] = useState(false)
    const [showConfirmDialog, setShowConfirmDialog] = useState(false);

    const copyToClipboard = (text: string, field: string) => {
        navigator.clipboard.writeText(text)
        setIsCopied({ ...isCopied, [field]: true })

        toast.success(`Copy ${field} thành công`)

        setTimeout(() => {
            setIsCopied({ ...isCopied, [field]: false })
        }, 2000)
    }

    const handleStatusChange = async () => {
        if (status !== order.status) {
            setIsUpdating(true)
            try {
                await updateOrderStatus(order._id, status, order.items)
                toast.success(`Cập nhật đơn thành công`)
            } catch (error) {
                console.log(error)
                toast.error(`Có lỗi xảy ra khi cập nhật đơn hàng`)
                setStatus(order.status)
            } finally {
                setIsUpdating(false)
            }
        }
    }

    const { color, text } = getStatusStyle(order.status);
    const isFinalStatus = order.status === 'completed' || order.status === 'cancelled'
    return (
        <>
            <div className="space-y-6">
                {/* Header section */}
                <div className="flex justify-start items-center">
                    <Link className='py-2 px-4 text-white bg-blue-500 rounded-md' href="/admin/transactions">
                        <span className="font-bold">Quay lại</span>
                    </Link>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    
                    <div>
                        <h1 className="text-2xl font-bold">Order #{order.orderId}</h1>
                    </div>

                    {!isFinalStatus && <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                        <Select value={status} onValueChange={(value) => setStatus(value as IOrderDetails["status"])}>
                            <SelectTrigger className="w-full sm:w-32">
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="pending">Đang xử lý</SelectItem>
                                <SelectItem value="completed">Thành công</SelectItem>
                                <SelectItem value="cancelled">Thất bại</SelectItem>
                            </SelectContent>
                        </Select>

                        <Button
                            onClick={() => setShowConfirmDialog(true)}
                            disabled={status === order.status || isUpdating}
                            className="w-full sm:w-auto"
                        >
                            {isUpdating ? 'Đang cập nhật' : 'Cập nhật'}
                        </Button>
                    </div>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Customer Information */}
                    <Card className="md:col-span-1">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User size={18} />
                                Thông tin khách hàng
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Tên</label>
                                    <p className="text-lg font-medium">{order.name}</p>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                                        <Phone size={14} /> Số điện thoại
                                    </label>
                                    <div className="flex items-center gap-2">
                                        <p className="text-lg">{order.phone}</p>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => copyToClipboard(order.phone, 'Số điện thoại')}
                                        >
                                            {isCopied['Phone'] ? <Check size={16} /> : <Copy size={16} />}
                                        </Button>
                                    </div>
                                </div>

                                {order.email && (
                                    <div>
                                        <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                                            <Mail size={14} /> Email
                                        </label>
                                        <div className="flex items-center gap-2">
                                            <p className="text-lg break-all">{order.email}</p>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => copyToClipboard(order.email || '', 'Email')}
                                            >
                                                {isCopied['Email'] ? <Check size={16} /> : <Copy size={16} />}
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                                        <MapPin size={14} />Địa chỉ
                                    </label>
                                    <p className="text-lg">{order.district}, {order.province}</p>
                                    {order.address && <p className="text-lg">{order.address}</p>}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Order Information */}
                    <Card className="md:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Info size={18} />
                                Thông tin tin Order
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                                        <Calendar size={14} /> Ngày
                                    </label>
                                    <p className="text-lg">{formatDate(order.createdAt || new Date(), true)}</p>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                                        <Truck size={14} /> Trạng thái
                                    </label>
                                    <Badge className={color}>
                                        {text}
                                    </Badge>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                                        <FileText size={14} /> Mã đơn hàng
                                    </label>
                                    <div className="flex items-center gap-2">
                                        <p className="text-lg font-mono">{order.orderId}</p>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => copyToClipboard(order.orderId, 'Order ID')}
                                        >
                                            {isCopied['Order ID'] ? <Check size={16} /> : <Copy size={16} />}
                                        </Button>
                                    </div>
                                </div>

                                {order.fingerprint && (
                                    <div>
                                        <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                                            <Fingerprint size={14} /> Fingerprint
                                        </label>
                                        <div className="flex items-center gap-2">
                                            <p className="text-lg font-mono truncate max-w-40">{order.fingerprint}</p>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => copyToClipboard(order.fingerprint || '', 'Fingerprint')}
                                            >
                                                {isCopied['Fingerprint'] ? <Check size={16} /> : <Copy size={16} />}
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                {order.ipAddress && (
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Địa chỉ IP</label>
                                        <div className="flex items-center gap-2">
                                            <p className="text-lg font-mono">{order.ipAddress}</p>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => copyToClipboard(order.ipAddress || '', 'Địa chỉ IP')}
                                            >
                                                {isCopied['IP Address'] ? <Check size={16} /> : <Copy size={16} />}
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                {order.referralCode && (
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Mã giới thiệu</label>
                                        <p className="text-lg">{order.referralCode}</p>
                                    </div>
                                )}
                            </div>

                            {order.note && (
                                <div className="mb-4">
                                    <label className="text-sm font-medium text-gray-500">Note</label>
                                    <p className="p-3 bg-gray-50 rounded-md text-gray-700">{order.note}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Order Items */}
                    <OrderProductTable items={order.items} totalPrice={order.totalPrice} />
                </div>
            </div>
            <ConfirmAction
                isOpen={showConfirmDialog}
                setIsOpen={setShowConfirmDialog}
                title="Xác nhận cập nhật trạng thái đơn hàng"
                description="Bạn có chắc chắn muốn cập nhật trạng thái đơn hàng này? Hành động này không thể hoàn tác."
                actionType="confirm"
                handleAction={handleStatusChange}
            />
            
        </>
    )
}

export default OrderDetails