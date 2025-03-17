'use server'

import { connectDb } from "@/lib/mongodb";
import { CollaboratorInputSchema, CollaboratorUpdateSchema } from "@/lib/validator";
import { User } from "@/models/user.model";
import { ICollaborator, ICollaboratorInput, ICollaboratorUpdate } from "@/types";
import { checkBreachedPassword, getSession, hashPassword } from "./auth.action";
import { ZodError } from "zod";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";

export const createCollaborator = async (collaborator: ICollaboratorInput) => {
    try {

        await connectDb();

        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create collaborator." };
        }

        const validation = CollaboratorInputSchema.safeParse(collaborator);
        if (!validation.success) {
            return { success: false, message: "Invalid collaborator data.", errors: validation.error.format() };
        }

        const existingUser = await User.findOne({
            $or: [
                { email: collaborator.email, },
                { collaboratorCode: collaborator.collaboratorCode }
            ]
        }).lean();

        if (existingUser) {
            return { success: false, message: " Người dùng đã tồn tại! thử email hoặc mã cộng tác viên khác" };
        }

        const passwordStatus = await checkBreachedPassword(collaborator.password);
        if (passwordStatus === "pwned") {
            return { success: false, message: "Mật khẩu đã bị rò rỉ, vui lòng chọn mật khẩu khác." };
        }

        const hashedPassword = await hashPassword(collaborator.password);

        const newUserData = {
            ...collaborator,
            password: hashedPassword,
        }

        const user = await User.create(newUserData);

        return { success: true, message: 'create collaborator successful', data: JSON.parse(JSON.stringify(user)) as ICollaboratorInput };
    } catch (error) {
        console.error(`❌ Failed to create collaborator:`, error);

        if (error instanceof ZodError) {
            return { success: false, message: "Validation error.", errors: error.format() };
        }
        revalidatePath('/admin/collaborators');

        return { success: false, message: "Failed to create collaborator." };
    }
};


//WARN: Nguy cơ bảo mật
// Tham số updatedData có thể chứa nhiều value hơn cần thiết, có nguy cơ bị lợi dụng truyền vào những field
// nguy hiểm như password, role. Cần xem xét để sửa.
export const updateCollaborator = async (_id: string, updatedData: ICollaboratorUpdate) => {
    try {

        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create a category." };
        }

        const validation = CollaboratorUpdateSchema.safeParse(updatedData);
        if (!validation.success) {
            return { success: false, message: "Invalid category data.", errors: validation.error.format() };
        }

        await connectDb();

        const updatedEntity = await User.findByIdAndUpdate(_id, updatedData, { new: true });

        revalidatePath("/admin/collaborators");

        const object = JSON.parse(JSON.stringify(updatedEntity));

        return {
            success: true,
            data: {
                ...object,
                password: undefined
            } as ICollaborator,
        };

    } catch (error) {
        console.error(`❌ Failed to update category:`, error);

        if (error instanceof ZodError) {
            return { success: false, message: "Validation error.", errors: error.format() };
        }

        return { success: false, message: "Failed to update category." };
    }
};

export const getAllCollaborators = async () => {
    try {
        await connectDb();
        const collaborators = await User.find({ role: "collaborator" }).lean();

        const transformObject = JSON.parse(JSON.stringify(collaborators));

        return transformObject.map((e: ICollaborator) => ({
            ...e,
            password: undefined
        }))  as ICollaborator[] ;
;
    } catch (error) {
        console.error(`❌ Failed to get all collaborator:`, error);
        return [];
    }
};

export const getCollaboratorById = async (id: string) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return { success: false, message: "Invalid product ID." };
        }

        await connectDb();

        const collaborator = await User.findById(id)
            .lean()
            .exec();

        const object = JSON.parse(JSON.stringify(collaborator));
        return {
            success: true,
            data: {
                ...object,
                password: undefined
            } as ICollaborator,
        };

    } catch (error) {
        console.log(error);
        return { success: false, message: "Failed to fetch product by ID." };
    }
}

export const deleteCollaborator = async (_id: string) => {
    try {
        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to delete collaborator." };
        }

        await connectDb();

        await User.findByIdAndDelete(_id);

        revalidatePath("/admin/collaborators");

        return { success: true, message: "Deleted successfully." };
    } catch (error) {
        console.error(`❌ Failed to delete collaborator:`, error);
        return { success: false, message: "Failed to delete collaborator." };
    }
}


