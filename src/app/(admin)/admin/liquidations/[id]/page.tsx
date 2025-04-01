import React from 'react'
import { notFound } from 'next/navigation';
import { getLiquidationById } from '@/actions/liquidation.action';
import LiquidationDetails from '@/components/liquidation/liquidation-detail';

export const dynamic = 'force-dynamic'

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
    const id = (await params).id;
    const order = await getLiquidationById(id);
    if(!order){
        return notFound();
    }
    return (
      <LiquidationDetails liquidation={order} />
    )
}

export default page

