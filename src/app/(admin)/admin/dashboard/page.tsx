import { HandCoins, Package, ShoppingCart } from "lucide-react";
import { analyzeOrdersByAddress, countDocuments, countDocumentsEachWeek, countOrderEachMonth, totalRevenue, totalRevenueEachWeek } from "@/actions/analytic.actions"
import { } from "@/actions/analytic.actions";
import { Product } from "@/models/product.model";
import { Order } from "@/models/order.model";
import CountCard from "@/components/dashboard/CountCard"
import OrderAddressPieChart from "@/components/dashboard/OrderAddressPieChart";
import OrderLineChart from "@/components/dashboard/OrderLineChart";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Tổng quan hệ thống',
  description: 'Tổng quan hệ thống',
}

export const dynamic = "force-dynamic"

const Page = async () => {
  const [
    productNum,
    orderNum,
    totalRevenueValue,
    orderEachMonth,
    productEachWeek,
    orderEachWeek,
    totalRevenueValueEachWeek,
    orderByAdress,
  ] = await Promise.all([
    countDocuments(Product),
    countDocuments(Order),
    totalRevenue(),
    countOrderEachMonth(7),
    countDocumentsEachWeek(Product),
    countDocumentsEachWeek(Order),
    totalRevenueEachWeek(),
    analyzeOrdersByAddress()
  ]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CountCard title="Sản phẩm" className="bg-blue-100" data={{ count: productNum, countEachWeek: productEachWeek }} icon={<Package size={50} className="text-blue-500" />} />
        <CountCard title="Đơn hàng" className="bg-amber-100" data={{ count: orderNum, countEachWeek: orderEachWeek }} icon={<ShoppingCart size={45} className="text-amber-500" />} />
        <CountCard title="Doanh thu" className="bg-emerald-100" data={{ count: totalRevenueValue, countEachWeek: totalRevenueValueEachWeek}} icon={<HandCoins size={45} className="text-emerald-500" />}  unit="₫"/>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <OrderLineChart data={orderEachMonth} />
        <OrderAddressPieChart data={orderByAdress.province} />
      </div>
    </>
  )
}

export default Page 
