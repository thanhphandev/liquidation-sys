import { getOrders } from '@/actions/order.action'
import OrderList from '@/components/orders/order-manager/order-list';
import React from 'react'
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Danh sách đơn hàng',
    description: 'Danh sách đơn hàng trong hệ thống',
}

export const dynamic = "force-dynamic"

const page = async () => {
    const order = await getOrders();
    return (
        <div>
            <OrderList  orders={order}/>
        </div>
    )
}

export default page
