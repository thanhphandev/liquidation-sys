'use client'

import { useReferralCodeStore } from '@/stores/referral-code-store'
import useSettingsStore from '@/stores/settings-store'
import React, { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { useSearchParams } from 'next/navigation'
import { useSessionStore } from '@/stores/session-store'

interface AppProviderProps {
    children: React.ReactNode
}

const AppProvider = ({ children }: AppProviderProps) => {
    const searchParams = useSearchParams();
    const { fetchSettings } = useSettingsStore();
    const { fetchSession } = useSessionStore();
    const { setReferralCode } = useReferralCodeStore();

    useEffect(() => {
        fetchSettings();
        fetchSession();
        const refCode = searchParams.get('ref')?.toUpperCase().trim();
        if (refCode) {
            setReferralCode(refCode);
        }
    }, [fetchSettings, searchParams, setReferralCode, fetchSession]);

    return (
        <>
            {children}
            <Toaster position="top-left" reverseOrder={false} />
        </>
    )
}

export default AppProvider
