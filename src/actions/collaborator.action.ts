'use server'

import { connectDb } from "@/lib/mongodb";
import { Collaborator, CollaboratorType } from "@/models/collaborator.model";
import { ICollaboratorInput } from "@/types";
import { getSession } from "./auth.action";
import { CollaboratorInputSchema } from "@/lib/validator";
import { ZodError } from "zod";
import { revalidatePath } from "next/cache";

export const createCollaborator = async (collaborator: ICollaboratorInput) => {

    try {

        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create collaborator." };
        }

        const validation = CollaboratorInputSchema.safeParse(collaborator);
        if (!validation.success) {
            return { success: false, message: "Invalid collaborator data.", errors: validation.error.format() };
        }

        await connectDb();

        const existingEntity = await Collaborator.findOne({ uidCode: collaborator.uidCode }).lean();
        if (existingEntity) {
            return { success: false, message: "Mã cộng tác viên đã tồn tại" };
        }

        const newEntity = await Collaborator.create(collaborator);

        return { success: true, message: 'create collaborator successful', data: JSON.parse(JSON.stringify(newEntity)) as CollaboratorType };
    } catch (error) {
        console.error(`❌ Failed to create collaborator:`, error);

        if (error instanceof ZodError) {
            return { success: false, message: "Validation error.", errors: error.format() };
        }
        revalidatePath('/admin/collaborators');

        return { success: false, message: "Failed to create collaborator." };
    }
};

export const updateCollaborator = async (_id: string, updatedData: ICollaboratorInput) => {
    try {

        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to update collaborator." };
        }

        const validation = CollaboratorInputSchema.safeParse(updatedData);
        if (!validation.success) {
            return { success: false, message: "Invalid category data.", errors: validation.error.format() };
        }

        await connectDb();

        const existingUid = await Collaborator.findOne({ uidCode: updatedData.uidCode }).lean();
        if (existingUid) {
            return { success: false, message: "Mã cộng tác viên đã tồn tại" };
        }

        const existingEntity = await Collaborator.findById(_id);
        if (!existingEntity) {
            return { success: false, message: "Category not found." };
        }

        const updatedEntity = await Collaborator.findByIdAndUpdate(_id, updatedData, { new: true });

        revalidatePath("/admin/collaborators");

        return { success: true, data: JSON.parse(JSON.stringify(updatedEntity)) as CollaboratorType };
    } catch (error) {
        console.error(`❌ Failed to update collaborator:`, error);

        if (error instanceof ZodError) {
            return { success: false, message: "Validation error.", errors: error.format() };
        }

        return { success: false, message: "Failed to update collaborator." };
    }
};

export const inscreaseCollaboratorVisitStat = async (_uiCode: string): Promise<void> => {
    await connectDb();

    await Collaborator.findOneAndUpdate({ uidCode: _uiCode}, { $inc: { visitCount: 1 }});
};

export const inscreaseCollaboratorOrderStat = async () => {
};

export const deleteCollaborator = async (_id: string) => {
    try {
        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to delete a collaborator." };
        }

        await connectDb();

        const existingEntity = await Collaborator.findById(_id);
        if (!existingEntity) {
            return { success: false, message: "Collaborator not found." };
        }

        await Collaborator.findByIdAndDelete(_id);

        revalidatePath("/admin/collaborators");

        return { success: true, message: "Collaborator deleted successfully." };
    } catch (error) {
        console.error(`❌ Failed to delete collaborator:`, error);
        return { success: false, message: "Failed to delete collaborator." };
    }
};

export const getAllCollaborators = async () => {
    try {
        await connectDb();
        const categories = await Collaborator.find().lean();
        return { success: true, data: JSON.parse(JSON.stringify(categories)) as CollaboratorType[] }

    } catch (error) {
        console.error(`❌ Failed to get all collaborators:`, error);
        return { success: false, message: "Failed to get all collaborators." };
    }
};

export const getCollaboratorById = async () => {
}

