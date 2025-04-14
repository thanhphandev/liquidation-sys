import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ICustomerInfo } from "@/types";

interface CustomerInfoStore {
    customerInfo: ICustomerInfo | null;
    setCustomerInfo: (info: ICustomerInfo) => void;
    clearCustomerInfo: () => void;
}

export const useCustomerInfoStore = create<CustomerInfoStore>()(
    persist(
        (set) => ({
            customerInfo: null,
            setCustomerInfo: (info) => set({ customerInfo: info }),
            clearCustomerInfo: () => set({ customerInfo: null }),
        }),
        { name: "customer-info" }
    )
)