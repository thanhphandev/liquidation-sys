'use server'

import type { ISetting } from '@/types';
import { getSession } from './auth.action';
import { SettingInputSchema } from '@/lib/validator';
import { connectDb } from '@/lib/mongodb';
import { Settings } from '@/models/setting.model';
import { revalidatePath } from 'next/cache';
import { ZodFormattedError } from 'zod';
import { INITIAL_SETTING } from '@/lib/consts';

type Result<T> = {
    success: boolean,
    message?: string,
    data?: T,
    errors?: ZodFormattedError<T,string>
}

const createSetting = async (setting: ISetting): Promise<Result<ISetting>> => {
    try {
        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create a setting." };
        }

        const validation = SettingInputSchema.safeParse(setting);
        if (!validation.success) {
            return { success: false, message: "Invalid setting data.", errors: validation.error.format() };
        }

        await connectDb();

        const existingSetting = await Settings.find().lean();

        if (existingSetting.length > 0) {
            return { success: false, message: "Setting đã tồn tại" };
        }

        const newSetting = await Settings.create(setting);

        return { success: true, message: 'Setting created successfully', data: JSON.parse(JSON.stringify(newSetting)) as ISetting};

    } catch (error) {
        console.log(`❌ Failed to create setting: `, error);
        return { success: false, message: "Failed to create setting." };
    }

};

export const updateSetting = async (setting: ISetting): Promise<Result<ISetting>> => {

    try {

        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create a setting." };
        }

        const validation = SettingInputSchema.safeParse(setting);
        if (!validation.success) {
            return { success: false, message: "Invalid product data.", errors: validation.error.format() };
        }

        await connectDb();

        const existingSettings = await Settings.find().lean();

        if (existingSettings.length == 0) {
            return await createSetting(setting);
        }

        const latestSettings = await Settings.find()
            .sort({ createdAt: -1 })
            .limit(1)
            .lean();

        const updatedSetting = await Settings.findByIdAndUpdate(latestSettings[0]._id, setting);

        if (!updatedSetting) {
            return { success: false, message: "Setting not found." };
        }

        revalidatePath('/admin/settings');

        return { success: true, message: 'Setting updated successfully', data: JSON.parse(JSON.stringify(updatedSetting)) as ISetting };
    } catch (error) {
        console.log(`❌ Failed to update setting: `, error);
        return { success: false, message: "Failed to update setting." };
    }
};


export const getSetting = async (): Promise<Result<ISetting>> => {

    try {

        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create a setting." };
        }

        await connectDb();

        const existingSettings = await Settings.find().lean();

        if (existingSettings.length == 0) {
            return await createSetting(INITIAL_SETTING);
        }

        const latestSettings = await Settings.find()
            .sort({ createdAt: -1 })
            .limit(1)
            .lean();


        if (!latestSettings) {
            return { success: false, message: "Setting not found." };
        }

        return { success: true, message: 'Setting updated successfully', data: JSON.parse(JSON.stringify(latestSettings[0])) as ISetting };
    } catch (error) {
        console.log(`❌ Failed to update setting: `, error);
        return { success: false, message: "Failed to update setting." };
    }
};
