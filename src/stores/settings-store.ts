import { create } from 'zustand'
import type { SettingType } from '@/models/setting.model'

interface SettingsStore {
  settings: SettingType | null
  setSettings: (data: SettingType) => void
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  settings: null,
  setSettings: (data) => set({ settings: data }),
}))
