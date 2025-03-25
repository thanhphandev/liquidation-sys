import { Package, ShoppingCart, Users } from "lucide-react";
import { analyzeOrdersByAddress, countDocuments, countDocumentsEachWeek, countOrderEachMonth } from "@/actions/analytic.actions"
import { } from "@/actions/analytic.actions";
import { Product, ProductType } from "@/models/product.model";
import { Order, OrderType } from "@/models/order.model";
import { User, UserType } from "@/models/user.model";
import CountCard from "@/components/dashboard/CountCard"
import OrderAddressPieChart from "@/components/dashboard/OrderAddressPieChart";
import OrderLineChart from "@/components/dashboard/OrderLineChart";


const Page = async () => {
  const [
    productNum,
    orderNum,
    userNum,
    orderEachMonth,
    productEachWeek,
    orderEachWeek,
    userEachWeek,
    orderByAdress,
  ] = await Promise.all([
    countDocuments<ProductType>(Product),
    countDocuments<OrderType>(Order),
    countDocuments<UserType>(User),
    countOrderEachMonth(7),
    countDocumentsEachWeek<ProductType>(Product),
    countDocumentsEachWeek<OrderType>(Order),
    countDocumentsEachWeek<UserType>(User),
    analyzeOrdersByAddress()
  ]);
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CountCard title="Sản phẩm" className="bg-blue-100" data={{ count: productNum, countEachWeek: productEachWeek }} icon={<Package size={50} className="text-blue-500" />} />
        <CountCard title="Đơn hàng" className="bg-amber-100" data={{ count: orderNum, countEachWeek: orderEachWeek }} icon={<ShoppingCart size={45} className="text-amber-500" />} />
        <CountCard title="Người dùng" className="bg-emerald-100" data={{ count: userNum, countEachWeek: userEachWeek }} icon={<Users size={45} className="text-emerald-500" />} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <OrderLineChart data={orderEachMonth} />
        <OrderAddressPieChart data={orderByAdress.province} />
      </div>
    </>
  )
}

export default Page 
