"use client";

import React, { useState } from "react";
import { ArrowUp, Package, Package2, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";

const LiquidationButton = () => {
    const [showOptions, setShowOptions] = useState(false);
    const router = useRouter();

    return (
        <div className="fixed bottom-8 right-8 flex flex-col items-end space-y-2 z-50">
            {showOptions && (
                <>
                    <button
                        onClick={() => router.push("/thanh-ly-san-pham")}
                        className="bg-white text-gray-800 p-3 rounded-lg flex items-center space-x-2 hover:bg-gray-100 transition-all duration-300"
                    >
                        <ShoppingBag className="w-5 h-5" />
                        <span>Thanh lý sản phẩm</span>
                    </button>
                    <button
                        onClick={() => router.push("/thanh-ly-tron-goi")}
                        className="bg-white text-gray-800 p-3 rounded-lg shadow-md flex items-center space-x-2 hover:bg-gray-100 transition-all duration-300"
                    >
                        <Package className="w-5 h-5" />
                        <span>Thanh lý trọn gói</span>
                    </button>
                </>
            )}
            <button
                onClick={() => setShowOptions(!showOptions)}
                className="bg-amber-500 text-white px-5 py-3 rounded-full shadow-lg hover:bg-amber-600 transition-all duration-300 hover:shadow-xl hover:scale-105 flex items-center gap-2"
            >
                <Package2 className="w-6 h-6" />
                <span className="text-base font-medium">Dịch vụ thanh lý</span>
            </button>

        </div>
    );
};

export default LiquidationButton;