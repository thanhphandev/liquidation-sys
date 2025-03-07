'use client'

import React from 'react'
import { Toaster } from 'react-hot-toast'

interface AppProviderProps {
    children: React.ReactNode
}

const AppProvider = ({ children }: AppProviderProps) => {
    return (
        <>
            {children}
            <Toaster
                position="top-right"
                reverseOrder={false}
            />
        </>
    )
}

export default AppProvider