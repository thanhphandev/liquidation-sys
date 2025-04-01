import React from 'react';

const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white/50">
      <div className="relative rounded-lg flex items-center justify-center flex-col">
        
        {/* Main spinning loader */}
        <div className="w-20 h-20 rounded-full border-4 border-gray-200 border-t-blue-600 border-r-indigo-600 border-b-purple-600 border-l-transparent animate-spin"></div>
        {/* Loading text with animation */}
        <div className="mt-6 text-center">
          <div className="text-gray-800 font-semibold tracking-wide flex justify-center items-center">
            ĐANG TẢI
            <span className="inline-flex ml-1 animate-bounce">.</span>
            <span className="inline-flex ml-0 animate-bounce delay-75">.</span>
            <span className="inline-flex ml-0 animate-bounce delay-150">.</span>
          </div>
          <div className="text-xs text-gray-500 mt-1">Hệ Thống Thanh Lý Long Xuyên</div>
        </div>
      </div>
    </div>
  );
};

export default Loading;
