"use client"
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
  ChartOptions,
} from 'chart.js';

import { useMemo } from "react";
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


const options: ChartOptions<'line'> = {
  responsive: true,
  elements: {
    line: {
      tension: 0.3,
    },
  },
  plugins: {
    legend: {
      position: 'bottom' as const,
    },
    datalabels: {
      display: false
    }
  },
  scales: {
    x: {
      grid: {
        display: false
      }
    }
  },
  maintainAspectRatio: false
};

type Props = {
  data: {
    labels: string[],
    data: number[]
  }
}


export default function OrderLineChart({ data}: Props) {

  const dataset = useMemo(() => ({
    labels: data.labels,
    datasets: [
      {
        label: 'Số lượng order',
        data: data.data,
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
    ],
  }), [data]);

  return (
    <Card className="py-5 px-3">
      <CardTitle>
        Số lượng đơn đặt theo tháng
      </CardTitle>
      <CardContent className="flex flex-row justify-center w-[100%] flex-1">
        <div className="w-[100%] h-[100%]">
          <Line data={dataset} options={options} className="w-[100%] h-[100%]" />
        </div>
      </CardContent>
    </Card>
  )
}

