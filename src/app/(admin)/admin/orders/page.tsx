import { getOrders } from '@/actions/order.action'
import React from 'react'

const page = async () => {
    const order = await getOrders();
    console.log(order)
    return (
        <div>page</div>
    )
}

export default page