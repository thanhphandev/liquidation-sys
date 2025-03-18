'use client'

import React from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, Home } from "lucide-react";
import { useRouter } from "next/navigation";

const OrderConfirmation = () => {
  const router = useRouter();
  return (
    <div className="">

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg">
          <div className="text-center">
            <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Yêu cầu mua hàng của bạn đã được ghi nhận!
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Cảm ơn bạn đã tin tưởng và sử dụng dịch vụ của chúng tôi.
            </p>

            <p className="text-gray-600 mb-8">
              Chúng tôi sẽ sớm liên hệ để xác nhận đơn hàng và hỗ trợ bạn trong quá trình mua sắm.
              Nếu cần thêm thông tin, vui lòng liên hệ với đội ngũ chăm sóc khách hàng của chúng tôi.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                className="flex items-center justify-center"
                onClick={() => router.push("/")}
              >
                <Home className="mr-2 h-4 w-4" />
                Tiếp tục mua sắm
              </Button>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;