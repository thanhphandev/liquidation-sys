'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpIcon, ArrowDownIcon, Users, DollarSign, Percent } from "lucide-react";
import { formatMoney } from "@/lib/utils";
import { motion } from "framer-motion";

interface PerformanceSummaryProps {
  totalEarnings: number;
  totalReferrals: number;
  commissionRate: number;
  lastMonthEarnings?: number;
}

const PerformanceSummary = ({
  totalEarnings,
  totalReferrals,
  commissionRate,
  lastMonthEarnings = 0
}: PerformanceSummaryProps) => {
  const earningsTrend = lastMonthEarnings ? 
    ((totalEarnings - lastMonthEarnings) / lastMonthEarnings * 100).toFixed(1) : 0;

  const performanceCards = [
    {
      title: "Tổng hoa hồng",
      value: formatMoney(totalEarnings),
      icon: <DollarSign className="h-4 w-4 text-blue-500" />,
      description: "Tổng thu nhập từ affiliate",
      trend: parseFloat(earningsTrend.toString())
    },
    {
      title: "Số người giới thiệu",
      value: totalReferrals.toString(),
      icon: <Users className="h-4 w-4 text-green-500" />,
      description: "Số người đã đăng ký qua link của bạn",
      trend: 0 // Add actual trend calculation if needed
    },
    {
      title: "Tỉ lệ hoa hồng",
      value: `${commissionRate}%`,
      icon: <Percent className="h-4 w-4 text-purple-500" />,
      description: "Tỉ lệ hoa hồng hiện tại của bạn",
      trend: 0
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {performanceCards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ 
            delay: index * 0.2, 
            duration: 0.5
          }}
        >
          <Card className="bg-gradient-to-br from-white to-blue-50/30 hover:shadow-lg transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {card.title}
              </CardTitle>
              {card.icon}
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-gray-800">
                    {card.value}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {card.description}
                  </p>
                </div>
                {card.trend !== 0 && (
                  <div className="flex items-center text-sm">
                    {card.trend > 0 ? (
                      <ArrowUpIcon className="h-4 w-4 text-green-500 mr-1" />
                    ) : (
                      <ArrowDownIcon className="h-4 w-4 text-red-500 mr-1" />
                    )}
                    <span className={`${card.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {Math.abs(card.trend)}%
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default PerformanceSummary;