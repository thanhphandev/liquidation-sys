'use client'

import React from "react";
import { CheckCircle, Home } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSettingsStore } from "@/stores/settings-store";
import formatPhoneNumber from "@/helpers/formatPhoneNumber";

const OrderConfirmation = () => {
  const router = useRouter();
  const { settings } = useSettingsStore();

  return (
    <div className="container mx-auto p-4">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl">
        <div className="text-center">
          <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Yêu cầu thanh lý của bạn đã được ghi nhận!
          </h1>

          <div className="h-1 w-24 bg-green-500 mx-auto mb-6"></div>

          <p className="text-lg text-gray-600 mb-6">
            Cảm ơn bạn đã tin tưởng và sử dụng dịch vụ của chúng tôi.
          </p>

          <div className="bg-gray-50 p-6 rounded-lg mb-8 text-left border border-gray-200">
            <h2 className="text-base font-semibold text-gray-800 mb-2">Thông tin hỗ trợ</h2>
            <p className="text-gray-600 mb-4">
              Chúng tôi sẽ sớm liên hệ để xác nhận đơn thanh lý và hỗ trợ bạn trong quá trình mua sắm.
              Nếu cần thêm thông tin, vui lòng liên hệ với đội ngũ chăm sóc khách hàng của chúng tôi.
            </p>
            {settings?.contactPhone && (
              <p className="text-gray-600">
                <span className="font-medium">Hotline:</span> {formatPhoneNumber(settings.contactPhone)}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="inline-flex justify-center items-center px-5 py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
              onClick={() => router.push("/")}
              type="button"
            >
              <Home className="mr-2 h-4 w-4" />
              Tiếp tục mua sắm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
