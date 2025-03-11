import { getSession } from '@/actions/auth.action';
import { redirect } from 'next/navigation'

import React from 'react'

const DashBoard = async () => {
    const session = await getSession();
    if(!session){
        console.log("Request Invalid")
        redirect("/login")
    }
    return (
        <div>DashBoard</div>
    )
}

export default DashBoard