"use client"
import { countOrdersInMonthYear } from "@/actions/analytic.actions";
import { Card, CardContent, CardTitle } from "../ui/card";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { useEffect, useMemo, useState } from "react";
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'bottom' as const,
    },
  },
};

const labels = (numOfMonth: number) => {
  const date = new Date()
  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  const result = [];

  while (numOfMonth > 0) {
    result.unshift(`${month < 10 ? "0" + month : month}/${year}`);
    month--;
    if (month < 1) {
      year--;
      month = 12;
    }
    numOfMonth--
  }
  return result;
}

export default function OrderLineChart() {

  const [dataset, setDataset] = useState<number[]>([]);

  const data = useMemo(() => ({
    labels: labels(7),
    datasets: [
      {
        label: 'Số lượng order',
        data: dataset,
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
    ],
  }), [dataset]);

  useEffect(() => {
    async function calculate() {
      const countOrderEachMonth = await Promise.all(labels(7).map(async (e) => {
        const month = parseInt(e.split("/")[0]);
        const year = parseInt(e.split("/")[1]);
        return await countOrdersInMonthYear({ year, month });
      }));
      setDataset(countOrderEachMonth)
    };

    calculate();
  }, [])

  return (
    <Card className="py-5 px-3">
      <CardTitle>
        Số lương đơn đặt theo tháng
      </CardTitle>
      <CardContent className="flex flex-row justify-center w-[100%]">
        <div className="w-[100%] h-[100%]">
          <Line data={data} options={options} className="w-[100%] h-[100%]"/>
        </div>
      </CardContent>
    </Card>
  )
}

