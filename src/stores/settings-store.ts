import { getSettings } from '@/actions/setting.action'
import type { SettingType } from '@/models/setting.model'
import { create } from 'zustand'

interface SettingsStore {
    settings: SettingType | null;
    fetchSettings: () => Promise<void>;
}

const useSettingsStore = create<SettingsStore>((set) => ({
    settings: null,
    fetchSettings: async () => {
        try {
            const settingData = await getSettings();
            if (settingData) {
                set(() => ({ settings: settingData }));
            }
        } catch (err) {
            console.error("Failed to fetch settings:", err);
        }
    },
}));

export default useSettingsStore;
