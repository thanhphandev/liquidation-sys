"use client"

import { Products } from "@/models/product.model";
import { Order } from "@/models/order.model";
import CountCard from "@/components/dashboard/CountCard"
import { HandCoins, Package, ShoppingCart } from "lucide-react";
import { countDocuments, countDocumentsEachWeek, totalRevenue, totalRevenueEachWeek } from "@/actions/analytic.actions"
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

type Data = {
  productNum: number,
  orderNum: number,
  totalRevenueValue: number,
  productEachWeek: number[],
  orderEachWeek: number[],
  totalRevenueValueEachWeek: number[],
}

export const CountCardContainer = () => {
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          productNum,
          orderNum,
          totalRevenueValue,
          productEachWeek,
          orderEachWeek,
          totalRevenueValueEachWeek,
        ] = await Promise.all([
          countDocuments(Products),
          countDocuments(Order),
          totalRevenue(),
          countDocumentsEachWeek(Products),
          countDocumentsEachWeek(Order),
          totalRevenueEachWeek(),
        ]);
        setData({
          productNum,
          orderNum,
          totalRevenueValue,
          productEachWeek,
          orderEachWeek,
          totalRevenueValueEachWeek,
        })
      } catch {
        toast.error("Lỗi khi lấy dữ liệu")
      }
    }

    fetchData()
  }, []);
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {
        data &&
        <>
          <CountCard title="Sản phẩm" className="bg-blue-100" data={{ count: data.productNum, countEachWeek: data.productEachWeek }} icon={<Package size={50} className="text-blue-500" />} />
          <CountCard title="Đơn hàng" className="bg-amber-100" data={{ count: data.orderNum, countEachWeek: data.orderEachWeek }} icon={<ShoppingCart size={45} className="text-amber-500" />} />
          <CountCard title="Doanh thu" className="bg-emerald-100" data={{ count: data.totalRevenueValue, countEachWeek: data.totalRevenueValueEachWeek }} icon={<HandCoins size={45} className="text-emerald-500" />} unit="₫" />
        </>
      }
    </div>
  )
}
