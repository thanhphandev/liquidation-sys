"use client"

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardTitle } from "../ui/card";
import { useMediaQuery } from "@/hooks/use-media-query";
import { countOrderEachMonth } from "@/actions/analytic.actions";
import { useQuery } from "@tanstack/react-query";

export default function OrderLineChart() {
  const isMobile = useMediaQuery('(max-width: 400px)');
  const { data } = useQuery({ queryKey: ["orderEachMonth"], queryFn: () => countOrderEachMonth(7) });

  return (
    <Card className="py-5 px-3 min-h-[300px]">
      <CardTitle>
        Số lượng đơn đặt theo tháng
      </CardTitle>
      <CardContent className="flex flex-row justify-center w-[100%] flex-1 px-0">
        <div className="w-[100%] h-[100%]">
          <ResponsiveContainer width="100%" height="100%" >
            <LineChart data={data}
              margin={{ top: 3, right: 30, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              {isMobile ?
                <XAxis dataKey="month" fontSize={12} interval={2} />
                :
                <XAxis dataKey="month" fontSize={12} interval={0} />
              }
              <YAxis fontSize={12} />
              <Tooltip formatter={(value) => [value, "Đơn hàng"]} />
              <Line type="monotone" dataKey="order" stroke="#8884d8" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
