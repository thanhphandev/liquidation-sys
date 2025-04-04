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

  const handleOptionClick = (path: string) => {
    router.push(path);
    setShowOptions(false);
  };

  return (
    <div className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 flex flex-col items-end space-y-3 z-50">
      {showOptions && (
        <div className="flex flex-col items-end space-y-2 animate-fadeIn">
          <button
            onClick={() => handleOptionClick("/thanh-ly-san-pham")}
            className="bg-gradient-to-r from-indigo-100 to-indigo-200 text-gray-800 px-4 py-3 rounded-lg flex items-center justify-center sm:justify-start shadow-md hover:from-indigo-200 hover:to-indigo-300 transition-all duration-300 w-full sm:w-auto min-w-48"
          >
            <ShoppingBag className="w-5 h-5 flex-shrink-0 text-indigo-700" />
            <span className="ml-2 text-sm font-medium whitespace-nowrap">Thanh lý sản phẩm</span>
          </button>
          <button
            onClick={() => handleOptionClick("/thanh-ly-tron-goi")}
            className="bg-gradient-to-r from-indigo-100 to-indigo-200 text-gray-800 px-4 py-3 rounded-lg flex items-center justify-center sm:justify-start shadow-md hover:from-indigo-200 hover:to-indigo-300 transition-all duration-300 w-full sm:w-auto min-w-48"
          >
            <Package className="w-5 h-5 flex-shrink-0 text-indigo-700" />
            <span className="ml-2 text-sm font-medium whitespace-nowrap">Thanh lý trọn gói</span>
          </button>
        </div>
      )}

      {/* Main buttons row */}
      <div className="flex space-x-2">
        {/* Main service button - always visible */}
        <button
          onClick={() => setShowOptions(!showOptions)}
          className={`bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-3 rounded-full shadow-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 flex items-center gap-2 ${
            showOptions ? "ring-4 ring-indigo-300 ring-opacity-50" : ""
          }`}
        >
          <Package2 className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium whitespace-nowrap">Cần Thanh Lý</span>
        </button>

        {/* Scroll to top button - visible after scrolling */}
        {showScrollButton && (
          <button
            onClick={scrollToTop}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-3 rounded-full shadow-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-300"
            aria-label="Return to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default FloatingActions;