import { } from "@/actions/analytic.actions";
import OrderAddressPieChart from "@/components/dashboard/OrderAddressPieChart";
import OrderLineChart from "@/components/dashboard/OrderLineChart";
import { CountCardContainer } from "@/components/dashboard/CountCardContainer";


const Page = async () => {
  return (
    <>
      <CountCardContainer />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <OrderLineChart />
        <OrderAddressPieChart />
      </div>
    </>
  )
}

export default Page 
