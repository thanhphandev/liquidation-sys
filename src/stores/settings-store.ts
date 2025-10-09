import { getSettings } from '@/actions/setting.action'
import type { SettingType } from '@/models/setting.model'
import { create } from 'zustand'

interface SettingsStore {
    settings: SettingType | null;
    isLoading: boolean;
}

let settingsInitialized = false;

const useSettingsStore = create<SettingsStore>(() => ({
    settings: null,
    isLoading: true,
}));

const initializeSettings = async () => {
    if (!settingsInitialized) {
        settingsInitialized = true;
        try {
            const settingData = await getSettings();
            useSettingsStore.setState({ 
                settings: settingData, 
                isLoading: false 
            });
        } catch (error) {
            console.error("❌ Lỗi tự khởi tạo settings:", error);
            useSettingsStore.setState({ isLoading: false });
        }
    }
};

initializeSettings();

export default useSettingsStore;
