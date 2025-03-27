import React from 'react'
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
import type { IOrderDetails } from '@/types'
import { formatMoney } from '@/lib/utils'
import { FileText } from 'lucide-react'

const OrderProductTable = ({ items, totalPrice }: { items: IOrderDetails["items"], totalPrice: IOrderDetails["totalPrice"]}) => {
    return (
        <Card className="md:col-span-3">
            <CardHeader>
                <CardTitle>Thông tin sản phẩm</CardTitle>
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
                            {items.map((item) => (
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
                                    <TableCell className="text-right">{formatMoney(item.price)}</TableCell>
                                    <TableCell className="text-right">{item.quantity}</TableCell>
                                    <TableCell className="text-right font-medium">
                                        {formatMoney(item.price * item.quantity)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <div className="mt-6 flex justify-end">
                    <div className="w-full md:w-64 space-y-2">
                        <div className="flex justify-between items-center text-base">
                            <span className='font-bold'>Tổng giá trị đơn:</span>
                            <span className="font-bold text-xl text-red-500">{formatMoney(totalPrice)}</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default OrderProductTable