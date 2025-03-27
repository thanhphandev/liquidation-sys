"use client"
import { cn } from "@/lib/utils";
import { Card } from "../ui/card";
import { ReactNode } from "react";
import roundNumber from "@/helpers/roundNumber";

import { MoveRight, TrendingDown, TrendingUp } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";



type StatusType = "increase" | "decrease" | "equal";

const statusVariant: {
  [key in StatusType]: {
    id: StatusType;
    stroke: string;
    fill: string;
    text: string;
  };
} = {
  "increase": {
    id: "increase",
    stroke: "rgb(80, 172, 114)",
    fill: "rgb(240, 253, 244)",
    text: "Tăng"
  },
  "equal": {
    id: "equal",
    stroke: "#000",
    fill: "hsl(0,0%,90%)",
    text: "Bằng"
  },
  "decrease": {
    id: "decrease",
    stroke: "rgb(188, 89, 92)",
    fill: "rgb(253, 243, 245)",
    text: "Giảm"
  }
}

type Props = {
  title: string,
  data: {
    count: number,
    countEachWeek: number[]
  },
  icon: ReactNode,
  className?: string,
  unit?: string
}

export default function CountCard({ title, data, icon, className, unit}: Props) {

  const arrCount = data.countEachWeek;
  const diff = arrCount[arrCount.length - 1] - arrCount[arrCount.length - 2];
  const status = diff > 0 ? statusVariant["increase"] : diff < 0 ? statusVariant["decrease"] : statusVariant["equal"]


  return (
    <Card className="py-0 flex flex-col overflow-hidden gap-0">
      <div className="py-2 px-8 flex flex-row width-[100%] justify-between items-center">
        <div className="flex flex-col">
          <p className="text-gray-600">{title}</p>
          <p className="font-bold text-3xl my-2">{roundNumber(data.count)}<span className="relative top-[-0.4em] left-[0.4em] text-[0.7em]">{unit}</span></p>
          <div className={"flex flex-row gap-1 text-[0.8rem] items-center"}>
            {
              status.id === "increase" ?
                <>
                  <TrendingUp color={status.stroke} />{`${status.text} ${roundNumber(diff)}`}
                </>
                : status.id === "decrease" ?
                  <>
                    <TrendingDown color={status.stroke} />{`${status.text} ${roundNumber(diff * -1)}`}
                  </>
                  :
                  <>
                    <MoveRight color={status.stroke} />{`${status.text}`}
                  </>
            }
          </div>
          <p className="text-[0.8rem] text-gray-500">So với tuần trước</p>
        </div>
        <div className={cn("flex items-center justify-center bg-amber-500 w-[80px] h-[80px] rounded-[100%]", className)}>
          {icon}
        </div>
      </div>
      <div>
        <ResponsiveContainer height={60} width="100%">
        <AreaChart data={data.countEachWeek.map(e => ({ name: "", uv: e }))}
          margin={{ top: 10, right: 0, left: 0, bottom: 1 }}>
          <Area type="monotone" dataKey="uv" stroke={status.stroke} fillOpacity={1} fill={status.fill} />
        </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
