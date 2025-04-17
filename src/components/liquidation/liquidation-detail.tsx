'use client'

import type { ILiquidationDetail, IOrderDetails } from '@/types'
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
import ConfirmAction from '@/components/widgets/confirm-action'
import Link from 'next/link'
import { updateLiquidationStatus } from '@/actions/liquidation.action'
import ProductGallery from '../products/product-gallery'

interface LiquidationDetailsProps {
  liquidation: ILiquidationDetail
}

const LiquidationDetails = ({ liquidation }: LiquidationDetailsProps) => {
  const [isCopied, setIsCopied] = useState<{ [key: string]: boolean }>({})
  const [status, setStatus] = useState<IOrderDetails["status"]>(liquidation.status)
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
    if (status !== liquidation.status) {
      setIsUpdating(true)
      try {
        await updateLiquidationStatus(liquidation._id, status)
        toast.success(`Cập nhật đơn thành công`)
      } catch {
        toast.error(`Có lỗi xảy ra khi cập nhật đơn hàng`)
        setStatus(liquidation.status)
      } finally {
        setIsUpdating(false)
      }
    }
  }

  const { color, text } = getStatusStyle(liquidation.status);
  const isFinalStatus = liquidation.status === 'completed' || liquidation.status === 'cancelled'
  return (
    <>
      <div className="space-y-6">
        {/* Header section */}
        <div className="flex justify-start items-center">
          <Link className='py-2 px-4 text-white bg-blue-500 rounded-md' href="/admin/liquidations">
            <span className="font-bold">Quay lại</span>
          </Link>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">

          <div className='flex flex-col gap-2'>
            <h1 className="text-2xl font-bold">Đơn thanh lý #{liquidation.liquidationId}</h1>
            <span className="text-sm text-gray-500 font-bold">Loại: {liquidation.type === 'san_pham' ? 'Thanh lý sản phẩm': 'Thanh lý trọn gói'}</span>
            <span className="text-sm text-gray-500">Ngày tạo: {formatDate(liquidation.createdAt || new Date(), true)}</span>
          </div>

          {!isFinalStatus && <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
            <Select value={status} onValueChange={(value) => setStatus(value as ILiquidationDetail["status"])}>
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
              disabled={status === liquidation.status || isUpdating}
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
                  <p className="text-lg font-medium">{liquidation.name}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                    <Phone size={14} /> Số điện thoại
                  </label>
                  <div className="flex items-center gap-2">
                    <p className="text-lg">{liquidation.phone}</p>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyToClipboard(liquidation.phone, 'Số điện thoại')}
                    >
                      {isCopied['Phone'] ? <Check size={16} /> : <Copy size={16} />}
                    </Button>
                  </div>
                </div>

                {liquidation.email && (
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                      <Mail size={14} /> Email
                    </label>
                    <div className="flex items-center gap-2">
                      <p className="text-lg break-all">{liquidation.email || '-'}</p>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copyToClipboard(liquidation.email || '', 'Email')}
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
                  <p className="text-lg">{liquidation.district}, {liquidation.province}</p>
                  {liquidation.address && <p className="text-lg">{liquidation.address}</p>}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Information */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info size={18} />
                Thông tin chi tiết
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                    <Calendar size={14} /> Ngày
                  </label>
                  <p className="text-lg">{formatDate(liquidation.createdAt || new Date(), true)}</p>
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
                    <p className="text-lg font-mono">{liquidation.liquidationId}</p>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyToClipboard(liquidation.liquidationId, 'Order ID')}
                    >
                      {isCopied['Order ID'] ? <Check size={16} /> : <Copy size={16} />}
                    </Button>
                  </div>
                </div>

                {liquidation.fingerprint && (
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                      <Fingerprint size={14} /> Fingerprint
                    </label>
                    <div className="flex items-center gap-2">
                      <p className="text-lg font-mono truncate max-w-40">{liquidation.fingerprint}</p>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copyToClipboard(liquidation.fingerprint || '-', 'Fingerprint')}
                      >
                        {isCopied['Fingerprint'] ? <Check size={16} /> : <Copy size={16} />}
                      </Button>
                    </div>
                  </div>
                )}

                {liquidation.ipAddress && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Địa chỉ IP</label>
                    <div className="flex items-center gap-2">
                      <p className="text-lg font-mono">{liquidation.ipAddress}</p>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copyToClipboard(liquidation.ipAddress || '-', 'Địa chỉ IP')}
                      >
                        {isCopied['IP Address'] ? <Check size={16} /> : <Copy size={16} />}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
              {liquidation.note && (
                <div className="mb-4">
                  <label className="text-sm font-medium text-gray-500">Note</label>
                  <p className="p-3 bg-gray-50 rounded-md text-gray-700">{liquidation.note}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        {liquidation.product && liquidation.type === 'san_pham' &&
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info size={18} />
                Thông tin sản phẩm
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <ProductGallery media={liquidation.product.media.length > 0 ? liquidation.product.media : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e']} />
                <div className='flex flex-col gap-3'>
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                      Tên hàng
                    </label>
                    <p className="text-lg">{liquidation.product.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                      Mô tả
                    </label>
                    <p className="text-lg">{liquidation.product.description || '-'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                      Giá
                    </label>
                    <p className="text-lg">{liquidation.product.price || "Giá thương lượng"}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                      Số lượng
                    </label>
                    <p className="text-lg">{liquidation.product.quantity}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                      Kích thước
                    </label>
                    <p className="text-lg">{liquidation.product.dimensions || '-'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                      Khuyết điểm
                    </label>
                    <p className="text-lg">{liquidation.product.defects.join(", ") || '-'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                      Màu sắc
                    </label>
                    <p className="text-lg">{liquidation.product.color || '-'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                      Nguồn gốc
                    </label>
                    <p className="text-lg">{liquidation.product.origin || '-'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                      Chất liệu
                    </label>
                    <p className="text-lg">{liquidation.product.material || '-'}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        }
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

export default LiquidationDetails

