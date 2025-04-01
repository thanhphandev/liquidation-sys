import LiquidationForm  from "@/components/liquidation/liquidation-form";

export default function Page() {

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main content */}
          <LiquidationForm type="tron_goi"/>
      </div>
    </div>
  )
}
