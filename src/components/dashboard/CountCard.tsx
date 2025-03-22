import { cn } from "@/lib/utils";
import { Card } from "../ui/card";
import { ReactNode } from "react";
import roundNumber from "@/helpers/roundNumber";

type Props = {
  title: string,
  num: number,
  icon: ReactNode,
  className?: string,
}

export default function CountCard({ title, num, icon, className}: Props) {

  return (
  <Card className="py-2 px-10 flex flex-row width-[100%] justify-between items-center">
      <div className="flex flex-col gap-2">
        <p className="text-gray-600">{title}</p>
        <p className="font-bold text-3xl">{roundNumber(num)}</p>
      </div>
      <div className={cn("flex items-center text-white justify-center bg-amber-500 w-[60px] h-[60px] rounded-[100%]", className)}>
        {icon}
      </div>
  </Card>
  )
}
