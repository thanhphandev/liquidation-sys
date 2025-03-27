import React from 'react'
import { getOrderById } from '@/actions/order.action'
import OrderDetails from '@/components/orders/order-view/order-details';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic'

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
    const id = (await params).id;
    const order = await getOrderById(id);
    if(!order){
        return notFound();
    }
    return (
        <div>
            <OrderDetails order={order} />
        </div>
    )
}

export default page