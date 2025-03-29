'use server'

import { connectDb } from "@/lib/mongodb";
import { IUser, IUserInput, IUserUpdate } from "@/types";
import { checkBreachedPassword, getCurrentUser, getSession } from "./auth.action";
import { UserInputSchema, UserUpdateSchema } from "@/lib/validator";
import { ZodError } from "zod";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { User } from "@/models/user.model";
import { Collaborator } from "@/models/collaborator.model";

export const createUser = async (userInput: IUserInput) => {
    try {

        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to create user." };
        }

        const validation = UserInputSchema.safeParse(userInput);

        if (!validation.success) {
            return { success: false, message: "Invalid collaborator data.", errors: validation.error.format() };
        }

        const passwordStatus = await checkBreachedPassword(userInput.password);
        if (passwordStatus === "pwned") {
            return { success: false, message: "Mật khẩu đã bị rò rỉ, vui lòng chọn mật khẩu khác." };
        }

        const userData = {
            name: userInput.name,
            email: userInput.email,
            password: userInput.password,
            role: userInput.role,
            data: {
                phone: userInput.phone
            }
        }

        const { user } = await auth.api.createUser({
            headers: await headers(),
            body: userData
        })

        return { success: true, message: 'create collaborator successful', data: user };
    } catch (error) {
        console.error(`❌ Failed to create collaborator:`, error);

        if (error instanceof ZodError) {
            return { success: false, message: "Validation error.", errors: error.format() };
        }
        revalidatePath('/admin/collaborators');

        return { success: false, message: "Failed to create user." };
    }
};


export const updateUser = async (_id: string, updatedData: IUserUpdate) => {
    try {

        const user = await getCurrentUser();
        if (!user) {
            return { success: false, message: "You must be logged in to create a category." };
        }

        if (user.role !== "admin" && user.id !== _id) {
            return { success: false, message: "Not have permission" };
        }

        const validation = UserUpdateSchema.safeParse(updatedData);
        if (!validation.success) {
            return { success: false, message: "Invalid user data.", errors: validation.error.format() };
        }

        await connectDb();

        const updatedEntity = await User.findByIdAndUpdate(_id, updatedData, { new: true }).select('-password');

        revalidatePath("/admin/users");

        const object = JSON.parse(JSON.stringify(updatedEntity));

        return {
            success: true,
            data: object as IUser,
        };

    } catch (error) {
        console.error(`❌ Failed to update category:`, error);

        if (error instanceof ZodError) {
            return { success: false, message: "Validation error.", errors: error.format() };
        }

        return { success: false, message: "Failed to update category." };
    }
};
export const getAllUsers = async () => {
    try {
        const query = await auth.api.listUsers({
            headers: await headers(),
            query: {}
        });
        return query.users;
    } catch (error) {
        console.error(`❌ Failed to get all users:`, error);
        return [];
    }
};


export const getUserById = async (id: string) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return { success: false, message: "Invalid product ID." };
        }

        await connectDb();

        const collaborator = await User.findById(id).lean().exec();

        const object = JSON.parse(JSON.stringify(collaborator));
        return {
            success: true,
            data: object as IUser,
        };

    } catch (error) {
        console.log(error);
        return { success: false, message: "Failed to fetch product by ID." };
    }
}

export const deleteUser = async (_id: string) => {
    try {
        const session = await getSession();
        if (!session) {
            return { success: false, message: "You must be logged in to delete collaborator." };
        }
        await Promise.all([
            auth.api.removeUser({
                headers: await headers(),
                body: {
                    userId: _id
                }
            }),
            Collaborator.findOneAndDelete({ userId: _id })
        ])

        revalidatePath("/admin/users");

        return { success: true, message: "Deleted successfully." };
    } catch (error) {
        console.error(`❌ Failed to delete collaborator:`, error);
        return { success: false, message: "Failed to delete collaborator." };
    }
}
// export const createUser = async (userInput: IUserInput) => {
//     try {
//
//         await connectDb();
//
//         const session = await getSession();
//         if (!session) {
//             return { success: false, message: "You must be logged in to create user." };
//         }
//
//         const validation = UserInputSchema.safeParse(userInput);
//
//         if (!validation.success) {
//             return { success: false, message: "Invalid collaborator data.", errors: validation.error.format() };
//         }
//
//         const existingUser = await User.findOne({
//              email: userInput.email,
//         }).lean();
//
//         if (existingUser) {
//             return { success: false, message: " Người dùng đã tồn tại! thử email hoặc mã cộng tác viên khác" };
//         }
//
//         const passwordStatus = await checkBreachedPassword(userInput.password);
//         if (passwordStatus === "pwned") {
//             return { success: false, message: "Mật khẩu đã bị rò rỉ, vui lòng chọn mật khẩu khác." };
//         }
//
//         const hashedPassword = await hashPassword(userInput.password);
//
//         const newUserData = {
//             ...userInput,
//             password: hashedPassword,
//         }
//
//         const user = await User.create(newUserData);
//
//         return { success: true, message: 'create collaborator successful', data: JSON.parse(JSON.stringify(user)) as IUser};
//     } catch (error) {
//         console.error(`❌ Failed to create collaborator:`, error);
//
//         if (error instanceof ZodError) {
//             return { success: false, message: "Validation error.", errors: error.format() };
//         }
//         revalidatePath('/admin/collaborators');
//
//         return { success: false, message: "Failed to create collaborator." };
//     }
// };
//
//
// export const updateUser = async (_id: string, updatedData: IUserUpdate) => {
//     try {
//
//         const session = await getSession();
//         if (!session) {
//             return { success: false, message: "You must be logged in to create a category." };
//         }
//
//         const validation = UserUpdateSchema.safeParse(updatedData);
//         if (!validation.success) {
//             return { success: false, message: "Invalid category data.", errors: validation.error.format() };
//         }
//
//         await connectDb();
//
//         const updatedEntity = await User.findByIdAndUpdate(_id, updatedData, { new: true }).select('-password');
//
//         revalidatePath("/admin/users");
//
//         const object = JSON.parse(JSON.stringify(updatedEntity));
//
//         return {
//             success: true,
//             data: object as IUser,
//         };
//
//     } catch (error) {
//         console.error(`❌ Failed to update category:`, error);
//
//         if (error instanceof ZodError) {
//             return { success: false, message: "Validation error.", errors: error.format() };
//         }
//
//         return { success: false, message: "Failed to update category." };
//     }
// };
// export const getAllUsers = async () => {
//     try {
//         await connectDb();
//         const users = await User.find().select("-password").lean();
//
//         const transformObject = JSON.parse(JSON.stringify(users));
//
//         return transformObject as IUser[];
//
//     } catch (error) {
//         console.error(`❌ Failed to get all users:`, error);
//         return [];
//     }
// };
//
//
// export const getUserById = async (id: string) => {
//     try {
//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return { success: false, message: "Invalid product ID." };
//         }
//
//         await connectDb();
//
//         const collaborator = await User.findById(id).select("-password")
//             .lean()
//             .exec();
//
//         const object = JSON.parse(JSON.stringify(collaborator));
//         return {
//             success: true,
//             data: object as IUser,
//         };
//
//     } catch (error) {
//         console.log(error);
//         return { success: false, message: "Failed to fetch product by ID." };
//     }
// }
//
// export const deleteUser = async (_id: string) => {
//     try {
//         const session = await getSession();
//         if (!session) {
//             return { success: false, message: "You must be logged in to delete collaborator." };
//         }
//
//         await connectDb();
//
//         await User.findByIdAndDelete(_id);
//
//         revalidatePath("/admin/collaborators");
//
//         return { success: true, message: "Deleted successfully." };
//     } catch (error) {
//         console.error(`❌ Failed to delete collaborator:`, error);
//         return { success: false, message: "Failed to delete collaborator." };
//     }
// }
