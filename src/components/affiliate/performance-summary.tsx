'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpIcon, ArrowDownIcon, Users, DollarSign, Percent } from "lucide-react";
import { formatMoney } from "@/lib/utils";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { getCollaboratorProfile } from "@/actions/collaborator-profile.action";
import { ICollaboratorDetails } from "@/types";

// interface PerformanceSummaryProps {
//   balance: number;
//   totalReferrals: number;
//   commissionRate: number;
//   lastMonthEarnings?: number;
// }

const PerformanceSummary = () => {

  const { data } = useQuery({
    queryKey: [ "collaboratorProfile" ],
    queryFn: getCollaboratorProfile
  })

  const performanceCards = (data: ICollaboratorDetails) => [
    {
      title: "Số dư tài khoản",
      value: formatMoney(data.balance),
      icon: <DollarSign className="h-4 w-4 text-blue-500" />,
      description: "Số dư hiện tại",
      trend: 0
    },
    {
      title: "Số người giới thiệu",
      value: data.totalReferrals.toString(),
      icon: <Users className="h-4 w-4 text-green-500" />,
      description: "Số người đã sử dụng mã của bạn",
      trend: 0 
    },
    {
      title: "Tỉ lệ hoa hồng",
      value: `${data.commissionRate}%`,
      icon: <Percent className="h-4 w-4 text-purple-500" />,
      description: "Tỉ lệ hoa hồng hiện tại của bạn",
      trend: 0
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      { data &&
        performanceCards(data).map((card, index) => (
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
