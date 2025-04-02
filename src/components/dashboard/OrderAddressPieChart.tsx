"use client"

import { Card, CardContent, CardTitle } from "../ui/card";
import { useCallback, useEffect, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Button } from "../ui/button";
import { ChevronLeft } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { analyzeOrdersByAddress } from "@/actions/analytic.actions";
import toast from "react-hot-toast";

type DistrictData = {
  name: string,
  districtsName: string[],
  districtsCount: number[],
}

type ProvincesData = {
  provinceName: string[],
  provinceCount: number[],
  province: {
    name: string,
    districtsName: string[]
    districtsCount: number[],
  }[]
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const RADIAN = Math.PI / 180;


export default function OrderAddressPieChart() {

  const [district, setDistrict] = useState<DistrictData | null>(null);
  const [provincesData, setProvincesData] = useState<ProvincesData | null>(null)

  const isMobile = useMediaQuery('(max-width: 400px)');
  const chartData = provincesData ? 
                    provincesData.provinceName.map((e, i) => ({ name: e, count: provincesData.provinceCount[i] }))
                    : [];
  const chartDistrictData = district ? district.districtsName.map((e, i) => ({ name: e, count: district.districtsCount[i] })) : []

  function handleClick(value: string, index: number): void {
    if(!provincesData) return;
    const provinceObj = provincesData.province[index];
    setDistrict(provinceObj);
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await analyzeOrdersByAddress()
        setProvincesData(data.province)
      } catch {
        toast.error("Lỗi khi lấy dữ liệu")
      }
    }

    fetchData()
  },[]);

  const renderCustomizedLabel = useCallback(({ cx, cy, midAngle, innerRadius, outerRadius, value, name }: {
    cx: number,
    cy: number,
    midAngle: number,
    innerRadius: number,
    outerRadius: number,
    percent: number;
    value: number;
    name: string;
  }) => {
    // const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const radius = isMobile ? innerRadius + (outerRadius - innerRadius) * 0.5 : outerRadius + 10;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text x={x} y={y} textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize={isMobile ? 9 : 13}>
        {name}{': '}{value}
      </text>
    );
  }, [isMobile]);

  return (
    <Card className="py-5 px-3 min-h-[300px]">
      <CardTitle>
        Đơn đặt theo địa chỉ
      </CardTitle>
      <CardContent className="flex justify-center items-center w-[100%] p-0 flex-col">
        <div className="w-[100%] h-[300px]">
          {district ?
            <div className="flex flex-row items-center justify-between h-[300px]">
              <Button size={"sm"} variant={"outline"} onClick={() => setDistrict(null)}>
                <ChevronLeft size={20} />
              </Button>
              <ResponsiveContainer width="100%">
                <PieChart>
                  <Pie
                    data={chartDistrictData}
                    dataKey="count"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    fill="#82ca9d"
                    label
                  >{chartDistrictData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                  </Pie>
                  <Tooltip formatter={(value, name) => [value, name]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            :
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  fill="#82ca9d"
                  label={renderCustomizedLabel}
                  onClick={handleClick}
                >{chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
                </Pie>
                <Tooltip formatter={(value, name) => [value, name]} />
              </PieChart>
            </ResponsiveContainer>
          }
        </div>
        {district && <div>{district.name}</div>}
      </CardContent>
    </Card>
  )
}
