"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp, Package, Package2, ShoppingBag } from "lucide-react";

const FloatingActions = () => {
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-8 right-8 flex flex-col items-end space-y-2 z-50">
      {/* Các nút dịch vụ thanh lý */}
      {showOptions && (
        <div className="flex flex-col items-end space-y-2 animate-fadeIn">
          <button
            onClick={() => {
              router.push("/thanh-ly-san-pham")
              setShowOptions(false)
            }}
            className="bg-amber-200 text-gray-800 p-3 rounded-lg flex items-center space-x-2 hover:bg-gray-100 transition-all duration-300 shadow-md"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Thanh lý sản phẩm</span>
          </button>
          <button
            onClick={() => {
              router.push("/thanh-ly-tron-goi")
              setShowOptions(false)
            }}
            className="bg-amber-200 text-gray-800 p-3 rounded-lg flex items-center space-x-2 hover:bg-gray-100 transition-all duration-300 shadow-md"
          >
            <Package className="w-5 h-5" />
            <span>Thanh lý trọn gói</span>
          </button>
        </div>
      )}

      {/* Nút mở menu dịch vụ + Nút cuộn lên trên */}
      <div className="flex space-x-2">
        {/* Nút dịch vụ thanh lý */}
        <button
          onClick={() => setShowOptions(!showOptions)}
          className="bg-amber-500 text-white px-4 py-3 rounded-full shadow-lg hover:bg-amber-600 transition-all duration-300 hover:shadow-xl hover:scale-105 flex items-center gap-2"
        >
          <Package2 className="w-6 h-6" />
          <span className="hidden sm:inline text-base font-medium">Dịch vụ thanh lý</span>
        </button>

        {/* Nút cuộn lên đầu trang (hiện khi cuộn xuống) */}
        {showScrollButton && (
          <button
            onClick={scrollToTop}
            className="bg-amber-500 text-white p-3 rounded-full shadow-lg hover:bg-amber-600 transition-all duration-300 hover:shadow-xl hover:scale-105"
            aria-label="Return to top"
          >
            <ArrowUp className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  );
};

export default FloatingActions;
