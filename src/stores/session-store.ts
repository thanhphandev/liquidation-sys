import { create } from "zustand";
import { authClient } from "@/lib/auth-client";
import { IUserWithRole } from "@/types";
import { getCurrentUser } from "@/actions/auth.action";

interface SessionState {
    user: IUserWithRole | null;
    referralCode: string | null;
    isLoading: boolean;
    fetchSession: () => Promise<void>;
    signOut: () => Promise<void>;
    setReferralCode: (referralCode: string) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
    user: null,
    referralCode: null,
    isLoading: true,

    fetchSession: async () => {
        try {
            const user = await getCurrentUser();

            if (!user) {
                set({ user: null, isLoading: false });
                return;
            }

            set({ user, isLoading: false });
        } catch (error) {
            console.error("❌ Lỗi lấy session:", error);
            set({ user: null, isLoading: false });
        }
    },

    signOut: async () => {
        try {
            await authClient.signOut();
            set({ user: null });
        } catch (error) {
            console.error("❌ Lỗi đăng xuất:", error);
        }
    },

    setReferralCode: (referralCode: string) => {
        set({ referralCode });
    },

}));
