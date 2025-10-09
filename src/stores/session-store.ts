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
    fetchSession: () => Promise<void>;
    signOut: () => Promise<void>;
    reset: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
    user: null,
    isLoading: true,

    fetchSession: async () => {
        set({ isLoading: true });

        try {
            const user = await getCurrentUser();
            if (!user) {
                set({ user: null, isLoading: false });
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

            set((prevState) => ({
                user: { ...prevState.user, ...user, ...collaboratorData },
                isLoading: false,
            }));
        } catch (error) {
            console.error("❌ Lỗi lấy session:", error);
            set((prevState) => ({
                user: prevState.user, // Giữ nguyên user cũ nếu lỗi
                isLoading: false,
            }));
        }
    },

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
