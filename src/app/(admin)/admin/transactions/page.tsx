import { getOrders } from '@/actions/order.action'
import OrderList from '@/components/orders/order-manager/order-list';
import React from 'react'

const page = async () => {
    const order = await getOrders();

    return (
        <div>
            <OrderList  orders={order}/>
        </div>
    )
}

export default page
