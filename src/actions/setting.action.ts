'use server'

import { auth } from '@/lib/auth';
import { connectDb } from '@/lib/mongodb';
import { Settings, type SettingType } from '@/models/setting.model';
import type { ISetting } from '@/types';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';

export const getSettings = async (): Promise<SettingType | null> => {
    try {

        await connectDb();

        const settings = await Settings.findOne({});

        if (!settings) return null;

        return JSON.parse(JSON.stringify(settings)) as SettingType;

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
            const isSuccess = await canUpdateSetting();

            if (!isSuccess) {
                return { success: false, message: "not have permission" };
            }
            await Settings.findOneAndUpdate(
                {},
                { $set: settingsData },
                { new: true }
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

async function canUpdateSetting() {
    const { success } = await auth.api.userHasPermission({
        headers: await headers(),
        body: {
            permission: {
                setting: ["update"]
            }
        }
    })
    return success;
}
