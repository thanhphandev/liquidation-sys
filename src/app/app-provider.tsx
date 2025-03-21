'use client'

import useSettingsStore from '@/stores/settings-store'
import React, { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'

interface AppProviderProps {
    children: React.ReactNode
}

const AppProvider = ({ children }: AppProviderProps) => {
    
    const { fetchSettings } = useSettingsStore();
    useEffect(() => {
        fetchSettings()
    }, [fetchSettings])

    return (
        <>
            {children}
            <Toaster
                position="top-left"
                reverseOrder={false}
            />
        </>
    )
}

export default AppProvider
