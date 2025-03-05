'use client'

import SideBar from '@/components/layout/admin/side-bar';
import React, { useState } from 'react'

const AdminLayout = () => {
    const [isNavOpen, setIsNavOpen] = useState(true);
    return (
        <div>
            <SideBar isOpen={isNavOpen} setOpen={setIsNavOpen}/>
        </div>
    )
}

export default AdminLayout