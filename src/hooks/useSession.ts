"use client"

import { getSession } from "@/actions/auth.action";
import { getUserById } from "@/actions/user.action";
import { IUser } from "@/types";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";


export default function useSession() {
    const [info, setInfo] = useState<IUser | null>(null);

    console.log("Render")

    useEffect(() => {
        const fetchSession = async () => {

            const session = await getSession();

            if(!session) {
                toast.error("Lỗi không lấy được session hiện tại")
                return;
            }

            const result = await getUserById(session.userId);

            if(!result.success || !result.data) {
                toast.error("Lỗi không lấy được thông tin người dùng")
                return;
            }
            setInfo(result.data);
        };

        fetchSession();
    }, []);

    return info;
}
