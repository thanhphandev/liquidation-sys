import { Package, ShoppingCart, Users } from "lucide-react";
import { countOrders, countProducts, countUsers } from "@/actions/analytic.actions"

import CountCard from "@/components/dashboard/CountCard"
import OrderAddressPieChart from "@/components/dashboard/OrderAddressPieChart";
import OrderLineChart from "@/components/dashboard/OrderLineChart";

const Page = async () => {
  const [productNum, orderNum, userNum] = await Promise.all([countProducts(), countOrders(), countUsers()]);
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CountCard title="Sản phẩm" className="bg-blue-300" num={productNum} icon={<Package size={40} />} />
        <CountCard title="Order" className="bg-amber-300" num={orderNum} icon={<ShoppingCart size={40} />} />
        <CountCard title="Người dùng" className="bg-emerald-300" num={userNum} icon={<Users size={40} />} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <OrderLineChart />
        <OrderAddressPieChart />
      </div>
    </>
  )
}

export default Page 
