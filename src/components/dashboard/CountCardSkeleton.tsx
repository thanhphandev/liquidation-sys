"use client"
import { Card } from "../ui/card";

export default function CountCardSkeleton() {
  return (
    <Card className="py-0 flex flex-col overflow-hidden gap-0 min-h-[197px] animate-pulse">
      <div className="py-2 px-8 flex flex-row width-[100%] justify-between items-center">
        <div className="flex flex-col">
          <p className="text-gray-600 mt-3 w-[5ch] h-[1.5rem] bg-gray-500 rounded-2xl"></p>
          <p className="font-bold text-3xl my-2 bg-gray-500 w-[2ch] h-[1.5rem] rounded-2xl"></p>
          <div className={"flex flex-row gap-1 h-[0.8rem] items-center bg-gray-500 rounded-2xl"}>
          </div>
          <p className="mt-1 h-[1rem] bg-gray-500 w-[10ch] p-0.5 rounded-2xl"></p>
        </div>
        <div className={"flex items-center justify-center bg-gray-500 w-[80px] h-[80px] rounded-[100%]"}>
        </div>
      </div>
      <div className="h-[60px]">
      </div>
    </Card>
  )
}

