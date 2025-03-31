import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react"





























































































































import { cn } from "@/lib/utils"

type StatusType = 'completed' | 'rejected'

interface WithdrawalStatusModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (status: StatusType, note: string) => Promise<void>
  currentStatus: 'pending' | 'completed' | 'rejected'
  statusType: StatusType
}

export function WithdrawalStatusModal({
  isOpen,
  onClose,
  onConfirm,
  currentStatus,
  statusType
}: WithdrawalStatusModalProps) {
  const [note, setNote] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  
  // Không hiển thị modal nếu trạng thái không phải là pending
  if (currentStatus !== 'pending') {
    return null
  }

  const statusConfig = {
    completed: {
      title: "Xác nhận thanh toán",
      description: "Đánh dấu giao dịch này đã được thanh toán thành công?",
      confirmText: "Xác nhận thanh toán",
      bgColor: "bg-emerald-100",
      iconColor: "text-emerald-600",
      buttonColor: "bg-emerald-600 hover:bg-emerald-700",
      icon: CheckCircle2,
      noteExample: "Ví dụ: Đã chuyển khoản ngày 25/10/2023 từ tài khoản 19xxxxxx54",
      alertText: "Hãy đảm bảo bạn đã thực hiện chuyển khoản thành công trước khi xác nhận."
    },
    rejected: {
      title: "Từ chối yêu cầu",
      description: "Bạn muốn từ chối yêu cầu rút tiền này?",
      confirmText: "Xác nhận từ chối",
      bgColor: "bg-rose-100",
      iconColor: "text-rose-600",
      buttonColor: "bg-rose-600 hover:bg-rose-700",
      icon: XCircle,
      noteExample: "Nhập lý do từ chối yêu cầu rút tiền này...",
      alertText: "Việc từ chối sẽ trả lại tiền vào số dư tài khoản của cộng tác viên."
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