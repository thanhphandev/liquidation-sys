"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp, Package, Package2, ShoppingBag, X } from "lucide-react";

const FloatingActions = () => {
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", checkScroll, { passive: true });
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
    <div className="fixed bottom-5 right-4 sm:bottom-7 sm:right-7 flex flex-col items-end gap-2.5 z-40">
      {showOptions && (
        <div className="flex flex-col items-end gap-2 animate-fadeIn motion-reduce:animate-none">
          <button
            type="button"
            onClick={() => handleOptionClick("/thanh-ly-san-pham")}
            className="bg-white text-slate-800 border border-slate-200 px-4 py-2.5 rounded-xl flex items-center gap-2.5 shadow-lg hover:bg-slate-50 hover:border-primary/40 transition-colors duration-200 min-w-48 cursor-pointer"
          >
            <ShoppingBag className="size-4 shrink-0 text-rose-600" />
            <span className="text-sm font-medium whitespace-nowrap">Thanh lý sản phẩm</span>
          </button>
          <button
            type="button"
            onClick={() => handleOptionClick("/thanh-ly-tron-goi")}
            className="bg-white text-slate-800 border border-slate-200 px-4 py-2.5 rounded-xl flex items-center gap-2.5 shadow-lg hover:bg-slate-50 hover:border-primary/40 transition-colors duration-200 min-w-48 cursor-pointer"
          >
            <Package className="size-4 shrink-0 text-amber-600" />
            <span className="text-sm font-medium whitespace-nowrap">Thanh lý trọn gói</span>
          </button>
        </div>
      )}

      {/* Main buttons row */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setShowOptions(!showOptions)}
          className={`bg-primary hover:bg-primary-dark text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-[background-color,box-shadow] duration-200 flex items-center gap-2 cursor-pointer ${
            showOptions ? "ring-4 ring-primary/20" : ""
          }`}
        >
          {showOptions ? (
            <X className="size-4 shrink-0" />
          ) : (
            <Package2 className="size-4 shrink-0 text-amber-400" />
          )}
          <span className="text-sm font-semibold whitespace-nowrap">Cần Thanh Lý</span>
        </button>

        {showScrollButton && (
          <button
            type="button"
            onClick={scrollToTop}
            className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 p-3 rounded-full shadow-md hover:shadow-lg transition-[background-color,box-shadow] duration-200 cursor-pointer"
            aria-label="Lên đầu trang"
          >
            <ArrowUp className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default FloatingActions;
