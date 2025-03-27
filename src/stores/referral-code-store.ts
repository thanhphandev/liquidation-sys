import { create } from 'zustand';

interface ReferralCodeStore {
    referralCode: string;
    setReferralCode: (referralCode: string) => void;
}

export const useReferralCodeStore = create<ReferralCodeStore>((set) => ({
    referralCode: '',
    setReferralCode: (referralCode) => set({ referralCode }),
}))