import { getLiquidations } from '@/actions/liquidation.action';
import LiquidationList from '@/components/liquidation/liquidation-list';
import React from 'react'

const page = async () => {
    const order = await getLiquidations();

    return (
        <div>
            <LiquidationList orders={order}/>
        </div>
    )
}

export default page

