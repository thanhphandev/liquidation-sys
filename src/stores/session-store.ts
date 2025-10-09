import { create } from "zustand";
import { authClient } from "@/lib/auth-client";
import { IUserWithRole } from "@/types";
import { getCurrentUser } from "@/actions/auth.action";
import { getCollaboratorById } from "@/actions/collaborator.action";

interface ICollaborator {
    referralCode: string;
    commissionRate: number;
}

interface SessionState {
    user: (IUserWithRole & Partial<ICollaborator>) | null;
    isLoading: boolean;
    signOut: () => Promise<void>;
    reset: () => void;
}

let sessionInitialized = false;

export const useSessionStore = create<SessionState>((set, get) => ({
    user: null,
    isLoading: true,

    signOut: async () => {
        try {
            await authClient.signOut();
            set({ user: null, isLoading: false });
        } catch (error) {
            console.error("❌ Lỗi đăng xuất:", error);
        }
    },

    reset: () => {
        set({ user: null, isLoading: false });
    }
}));

const initializeSession = async () => {
    if (!sessionInitialized) {
        sessionInitialized = true;
        try {
            const user = await getCurrentUser();
            if (!user) {
                useSessionStore.setState({ user: null, isLoading: false });
                return;
            }

            let collaboratorData: Partial<ICollaborator> = {};

            if (user.role === "collaborator") {
                try {
                    const collaborator = await getCollaboratorById(user.id);
                    if (collaborator) {
                        collaboratorData = {
                            referralCode: collaborator.referralCode,
                            commissionRate: collaborator.commissionRate,
                        };
                    }
                } catch (collabError) {
                    console.error("⚠️ Lỗi lấy dữ liệu cộng tác viên:", collabError);
                }
            }

            useSessionStore.setState({ 
                user: { ...user, ...collaboratorData }, 
                isLoading: false 
            });
        } catch (error) {
            console.error("❌ Lỗi tự khởi tạo session:", error);
            useSessionStore.setState({ isLoading: false });
        }
    }
};

initializeSession();
