"use client"

import { analyzeOrdersByAddress } from "@/actions/analytic.actions";
import { Card, CardContent, CardTitle } from "../ui/card";
import { Chart as ChartJS, ArcElement, Tooltip, ChartOptions, ChartEvent, ActiveElement } from 'chart.js';
import ChartDataLabels, { Context } from 'chartjs-plugin-datalabels';
import { useEffect, useState } from "react";
import { Pie } from 'react-chartjs-2';
import { ChevronLeft } from "lucide-react";
import { Button } from "../ui/button";

ChartJS.register(ArcElement, Tooltip, ChartDataLabels);

const optionFacory = (title?: string, onClick?: (event: ChartEvent, elements: ActiveElement[], chart: ChartJS) => void): ChartOptions<'pie'> => ({
  responsive: true,
  plugins: {
    legend: {
      display: false
    },
    title: {
      display: true,
      position: "bottom",
      text: title,
      font: {
        size: 18,
        weight: 'bold'
      },
      padding: {
        top: 10,
        bottom: 20
      },
      color: '#333'
    },
    datalabels: {
      display: true,
      formatter: function(value: number, context: Context) {
        if(context.chart.data.labels)
          return `${context.chart.data.labels[context.dataIndex]}: ${value}`;
        }
    }
  },
  onClick: onClick
})

const dataFactory = (listLabel: string[], data: number[], label?: string) => (
  {
    labels: listLabel,
    datasets: [
      {
        label: label,
        data: data,
        backgroundColor: [
          'rgba(255, 99, 132, 0.2)',
          'rgba(54, 162, 235, 0.2)',
          'rgba(255, 206, 86, 0.2)',
          'rgba(75, 192, 192, 0.2)',
          'rgba(153, 102, 255, 0.2)',
          'rgba(255, 159, 64, 0.2)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)',
        ],
        borderWidth: 1,
      },
    ],
  })


export default function OrderAddressPieChart() {

  const [province, setProvinces] = useState<
    {
      provinceName: string[],
      provinceCount: number[],
      province: {
        name: string,
        districtsName: string[]
        districtsCount: number[],
      }[]
    }
  >({
    provinceName: [],
    provinceCount: [],
    province: []
  });

  const [district, setDistrict] = useState<
    {
      name: string,
      districtsName: string[],
      districtsCount: number[],
    } | null>(null)


  useEffect(() => {
    async function calculate() {
      const result = await analyzeOrdersByAddress();
      setProvinces(result.province);
    };

    calculate();
  }, []);

  function handleClick(_: ChartEvent, elements: ActiveElement[]): void {
    if (!elements || !elements[0]) return;
    const provinceObj = province.province[elements[0].index];
    setDistrict(provinceObj);
  }


  return (
    <Card className="py-5 px-3">
      <CardTitle>
        Đơn đặt theo địa chỉ
      </CardTitle>
      <CardContent className="flex justify-center items-center w-[100%] p-0">
        <div className="w-[70%]">
          {district ?
            <div className="flex flex-row items-center justify-between">
              <Button size={"sm"} variant={"outline"} onClick={() => setDistrict(null)}>
                <ChevronLeft size={20} />
              </Button>
              <Pie plugins={[ChartDataLabels]} data={dataFactory(district.districtsName, district.districtsCount)} options={optionFacory(district.name)} />
            </div>
            :
            <Pie plugins={[ChartDataLabels]} data={dataFactory(province.provinceName, province.provinceCount)} options={optionFacory("Theo tỉnh - thành phố", handleClick)} />
          }
        </div>
      </CardContent>
    </Card>
  )
}
