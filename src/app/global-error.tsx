'use client';

import React, { useEffect } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <html lang="vi">
      <head>
        <meta name="apple-mobile-web-app-title" content="Thanh Lý Long Xuyên" />
      </head>
      <body>
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
          <div className="w-full max-w-md px-4">
            <div className="overflow-hidden bg-white rounded-xl shadow-sm border border-gray-100">
              {/* Subtle error indicator */}
              <div className="h-1 w-full bg-gradient-to-r from-red-400 to-red-500"></div>

              <div className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-50">
                    <AlertCircle size={20} className="text-red-500" />
                  </div>
                  <h2 className="text-lg font-medium text-gray-900">
                    Đã xảy ra lỗi
                  </h2>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Rất tiếc, đã xảy ra lỗi khi tải trang này. Vui lòng thử lại sau hoặc liên hệ với đội hỗ trợ của chúng tôi nếu lỗi vẫn tiếp tục xảy ra.
                </p>

                {error?.digest && (
                  <div className="px-3 py-2 bg-gray-50 rounded-md text-xs font-mono text-gray-500 mb-6">
                    Mã lỗi: {error.digest}
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <button
                    onClick={reset}
                    className="flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-red-600 rounded-lg hover:from-red-600 hover:to-red-700 transition-colors duration-300 focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 focus:outline-none"
                  >
                    <RefreshCw size={14} className="mr-2" />
                    Thử lại
                  </button>

                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-gray-700 transition-colors duration-200"
                  >
                    Báo cáo vấn đề
                  </a>
                </div>
              </div>

              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    Cần giúp đỡ?
                  </span>
                  <a
                    href="mailto:thanhphanvan1610@gmail.com"
                    className="text-xs font-medium text-red-500 hover:text-red-600 transition-colors duration-200"
                  >
                    Liên hệ hỗ trợ
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  )

}