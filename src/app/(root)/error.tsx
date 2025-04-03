'use client';

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-lg p-8 mx-auto">
        <div className="overflow-hidden bg-white rounded-lg shadow-lg">
          {/* Red header bar */}
          <div className="bg-red-500 p-4">
            <div className="flex items-center">
              <AlertCircle size={28} className="text-white" />
              <h2 className="ml-3 text-xl font-bold text-white">
                Đã có lỗi xảy ra
              </h2>
            </div>
          </div>
          
          {/* Error content */}
          <div className="p-6">
            <p className="mb-6 text-gray-700 text-base leading-relaxed">
              Rất tiếc, đã xảy ra lỗi khi tải trang này. Vui lòng thử lại sau hoặc liên hệ với đội hỗ trợ của chúng tôi nếu lỗi vẫn tiếp tục xảy ra.
            </p>
            
            <div className="text-gray-500 text-sm mb-6 p-3 bg-gray-50 rounded border border-gray-200">
              <code className="font-mono">
                {error?.digest && `Mã lỗi: ${error.digest}`}
              </code>
            </div>
            
            <div className="flex justify-center">
              <Button 
                onClick={reset} 
                className="bg-red-500 hover:bg-red-600 text-white flex items-center"
              >
                <RefreshCw size={16} className="mr-2" />
                Thử lại
              </Button>
            </div>
          </div>
          
          {/* Footer */}
          <div className="p-4 bg-gray-50 border-t text-center">
            <p className="text-sm text-gray-500">
              Nếu cần hỗ trợ, vui lòng liên hệ: <span className="font-medium">thanhphanvan1610@gmail.com</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}