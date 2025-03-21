'use server'

import type { ISetting } from '@/types';
import { connectDb } from '@/lib/mongodb';
import { Settings } from '@/models/setting.model';
import { revalidatePath } from 'next/cache';

export const getSettings = async (): Promise<ISetting | null> => {
    try {

        await connectDb();

        const settings = await Settings.findOne({});

        if (!settings) return settings;

        return JSON.parse(JSON.stringify(settings)) as ISetting;

    } catch (error) {
        console.log(`❌ Failed to get setting: `, error);
        return null
    }
};

export async function createOrUpdateSettings(settingsData: ISetting) {
    try {
        await connectDb();
        const existingSettings = await Settings.findOne({});
        if (existingSettings) {
            await Settings.findOneAndUpdate(
                {},
                { $set: settingsData },
                { new: true}
            );
            revalidatePath("/admin/settings");
            return { success: true, message: "Cập nhật thành công" };
        } else {
            const newSettings = new Settings(settingsData);
            await newSettings.save();

            return {
                success: true,
                message: "Tạo mới thành công"
            }
        }
    } catch (error) {
        console.error("Error in createOrUpdateSettings:", error);
        return {
            success: false,
            message: "Đã có lỗi xảy ra"
        }
    }
}
