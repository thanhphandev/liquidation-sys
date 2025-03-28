"use client"

import { getCurrentUser } from "@/actions/auth.action";
import { IUserWithRole } from "@/types";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";


export default function useSession() {
    const [info, setInfo] = useState<IUserWithRole | null>(null);

    useEffect(() => {
        const fetchSession = async () => {

            const user = await getCurrentUser();

            if(!user) {
                toast.error("Lỗi không lấy được thông tin người dùng")
                return;
            }
            setInfo(user);
        };

        fetchSession();
    }, []);

    return info;
}
