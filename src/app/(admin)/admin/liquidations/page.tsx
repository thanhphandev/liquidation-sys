import { getLiquidations } from '@/actions/liquidation.action';
import LiquidationList from '@/components/liquidation/liquidation-list';
import React from 'react'
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Danh sách thanh lý',
    description: 'Danh sách thanh lý trong hệ thống',
}

export const dynamic = "force-dynamic"

const page = async () => {
    const order = await getLiquidations();

    return (
        <div>
            <LiquidationList orders={order}/>
        </div>
    )
}

export default page

