'use client'

import { useReferralCodeStore } from '@/stores/referral-code-store'
import { useSettingsStore } from '@/stores/settings-store'
import React, { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { useSearchParams } from 'next/navigation'
import { useSessionStore } from '@/stores/session-store'
import { useSettingsQuery } from '@/hooks/use-setting-query'

interface AppProviderProps {
    children: React.ReactNode
}

const AppProvider = ({ children }: AppProviderProps) => {
    const searchParams = useSearchParams();
    const { data: settings, isSuccess } = useSettingsQuery()
    const { setSettings } = useSettingsStore();
    const {  fetchSession } = useSessionStore();
    const { setReferralCode } = useReferralCodeStore();

    useEffect(() => {
        if (isSuccess && settings) {
            setSettings(settings);
        }
        fetchSession();
        const refCode = searchParams.get('ref')?.toUpperCase().trim();
        console.log(`refCode from search params:`, refCode);
        if (refCode) {
            console.log(`Setting referral code:`, refCode);
            setReferralCode(refCode);
        }
    }, [searchParams, setReferralCode, fetchSession, isSuccess, settings, setSettings]);

    return (
        <>
            {children}
            <Toaster position="top-left" reverseOrder={false} />
        </>
    )
}

export default AppProvider
