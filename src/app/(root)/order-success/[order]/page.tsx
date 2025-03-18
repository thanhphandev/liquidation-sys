'use client'

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, ShoppingBag, Home } from "lucide-react";
import { notFound, useParams, useRouter } from "next/navigation";

const OrderConfirmation = () => {
  const { order } = useParams();
  const router = useRouter();
  if (!order) {
    return notFound();
  }

  return (
    <div className="min-h-screen">

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-sm">
          <div className="text-center">
            <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Yêu cầu mua hàng của bạn đã được xác nhận!
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Cám ơn bạn đã sử dụng dịch vụ của chúng tôi
            </p>

            <div className="bg-gray-50 p-4 rounded-md mb-8">
              <p className="text-sm text-gray-500 mb-1">Mã Order</p>
              <p className="text-xl font-medium">{order}</p>
            </div>

            <p className="text-gray-600 mb-8">
              We've sent a confirmation email to your email address with all the
              details of your order. Your items will be shipped within 1-3
              business days.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                className="flex items-center justify-center"
                onClick={() => router.push("/")}
              >
                <Home className="mr-2 h-4 w-4" />
                Return to Home
              </Button>

              <Button
                className="flex items-center justify-center bg-blue-600 hover:bg-blue-700"
                onClick={() => router.push("/orders")}
              >
                <ShoppingBag className="mr-2 h-4 w-4" />
                Xem yêu cầu mua hàng
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;