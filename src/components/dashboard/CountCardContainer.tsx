"use client"

import CountCard from "@/components/dashboard/CountCard"
import { HandCoins, Package, ShoppingCart } from "lucide-react";
import {
  countOrder,
  countOrderEachWeek,
  countProduct,
  countProductEachWeek,
  totalRevenue,
  totalRevenueEachWeek,
} from "@/actions/analytic.actions"
import CountCardSkeleton from "./CountCardSkeleton";
import { useQueries } from "@tanstack/react-query";

// type Data = {
//   productNum: number,
//   orderNum: number,
//   totalRevenueValue: number,
//   productEachWeek: number[],
//   orderEachWeek: number[],
//   totalRevenueValueEachWeek: number[],
// }

export const CountCardContainer = () => {

  const [
    { data: orderNum },
    { data: orderEachWeek },
    { data: productNum },
    { data: productEachWeek },
    { data: totalRevenueValue },
    { data: totalRevenueValueEachWeek }
  ]
    = useQueries({
      queries: [
        { queryKey: ["orderNum"], queryFn: countOrder },
        { queryKey: ["orderEachWeek"], queryFn: countOrderEachWeek },
        { queryKey: ["productNum"], queryFn: countProduct },
        { queryKey: ["productEachWeek"], queryFn: countProductEachWeek },
        { queryKey: ["totalRevenueValue"], queryFn: () => totalRevenue() },
        { queryKey: ["totalRevenueValueEachWeek"], queryFn: () => totalRevenueEachWeek() }
      ]
    });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {
        productNum && productEachWeek ?
          <CountCard title="Sản phẩm" className="bg-blue-100" data={{ count: productNum, countEachWeek: productEachWeek }} icon={<Package size={50} className="text-blue-500" />} />
          :
          <CountCardSkeleton />
      }
      {
        orderNum && orderEachWeek ?
          <CountCard title="Đơn hàng" className="bg-amber-100" data={{ count: orderNum, countEachWeek: orderEachWeek }} icon={<ShoppingCart size={45} className="text-amber-500" />} />
          :
          <CountCardSkeleton />
      }
      {
        totalRevenueValue && totalRevenueValueEachWeek ?
          <CountCard title="Doanh thu" className="bg-emerald-100" data={{ count: totalRevenueValue, countEachWeek: totalRevenueValueEachWeek }} icon={<HandCoins size={45} className="text-emerald-500" />} unit="₫" />
          :
          <CountCardSkeleton />
      }
    </div>
  )
}
