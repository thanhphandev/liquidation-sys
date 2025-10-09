'use client'

import { useReferralCodeStore } from '@/stores/referral-code-store'
import React, { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { useSearchParams } from 'next/navigation'

interface AppProviderProps {
    children: React.ReactNode
}

const AppProvider = ({ children }: AppProviderProps) => {
    const searchParams = useSearchParams();
    const { setReferralCode } = useReferralCodeStore();

    useEffect(() => {
        const refCode = searchParams.get('ref')?.toUpperCase().trim();
        if (refCode) {
            setReferralCode(refCode);
        }
    }, [searchParams, setReferralCode]);

    return (
        <>
            {children}
            <Toaster position="top-left" reverseOrder={false} />
        </>
    )
}

export default AppProvider
