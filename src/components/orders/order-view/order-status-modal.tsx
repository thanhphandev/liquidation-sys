'use client'

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import type { IOrderDetails } from "@/types"

type StatusType = 'completed' | 'cancelled'

interface OrderStatusModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (status: StatusType, note: string) => Promise<void>
  currentStatus: IOrderDetails["status"]
  statusType: StatusType
}

export function OrderStatusModal({
  isOpen,
  onClose,
  onConfirm,
  currentStatus,
  statusType
}: OrderStatusModalProps) {
  const [note, setNote] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  
  // Không hiển thị modal nếu trạng thái đã là completed hoặc cancelled
  if (currentStatus === 'completed' || currentStatus === 'cancelled') {
    return null
  }

  const statusConfig = {
    completed: {
      title: "Xác nhận hoàn thành đơn hàng",
      description: "Bạn muốn đánh dấu đơn hàng này đã hoàn thành thành công?",
      confirmText: "Xác nhận hoàn thành",
      bgColor: "bg-emerald-100",
      iconColor: "text-emerald-600",
      buttonColor: "bg-emerald-600 hover:bg-emerald-700",
      icon: CheckCircle2,
      noteExample: "Ví dụ: Giao hàng thành công ngày 25/10/2023, đã xác nhận với khách hàng",
      alertText: "Đơn hàng sẽ được đánh dấu là hoàn thành và không thể thay đổi trạng thái sau đó."
    },
    cancelled: {
      title: "Xác nhận hủy đơn hàng",
      description: "Bạn muốn hủy đơn hàng này?",
      confirmText: "Xác nhận hủy",
      bgColor: "bg-rose-100",
      iconColor: "text-rose-600",
      buttonColor: "bg-rose-600 hover:bg-rose-700",
      icon: XCircle,
      noteExample: "Nhập lý do hủy đơn hàng này...",
      alertText: "Đơn hàng sẽ được đánh dấu là đã hủy và không thể thay đổi trạng thái sau đó."
    }
  }

  const handleConfirm = async () => {
    setIsProcessing(true)
    try {
      await onConfirm(statusType, note)
    } finally {
      setIsProcessing(false)
      setNote("")
      onClose()
    }
  }

  const config = statusConfig[statusType]
  const StatusIcon = config.icon

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] p-6 rounded-xl">
        <DialogHeader className="mb-2">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-full", config.bgColor)}>
              <StatusIcon className={cn("h-5 w-5", config.iconColor)} />
            </div>
            <DialogTitle className="text-xl font-semibold">{config.title}</DialogTitle>
          </div>
        </DialogHeader>

        <div className="py-4 space-y-5">
          <p className="text-gray-700">{config.description}</p>
          
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-amber-800 flex items-start gap-3 shadow-sm">
            <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium">Lưu ý quan trọng</p>
              <p className="text-sm mt-1">
                {config.alertText}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="note" className="text-sm font-medium text-gray-700 flex items-center gap-1">
              Ghi chú <span className="text-xs text-gray-500">(không bắt buộc)</span>
            </label>
            <Textarea
              id="note"
              placeholder={config.noteExample}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="min-h-[100px] resize-none border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg transition-all"
            />
          </div>
        </div>

        <DialogFooter className="gap-3 mt-2">
          <Button 
            variant="outline" 
            onClick={onClose}
            disabled={isProcessing}
            className="border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
          >
            Hủy
          </Button>
          <Button 
            onClick={handleConfirm} 
            className={cn(config.buttonColor, "text-white transition-colors")}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Đang xử lý...
              </span>
            ) : (
              config.confirmText
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}