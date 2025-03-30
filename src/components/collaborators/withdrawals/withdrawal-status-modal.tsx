import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react"

type StatusType = 'completed' | 'rejected'

interface WithdrawalStatusModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (status: StatusType, note: string) => Promise<void>
  withdrawalId: string
  currentStatus: 'pending' | 'completed' | 'rejected'
  statusType: StatusType
}

export function WithdrawalStatusModal({
  isOpen,
  onClose,
  onConfirm,
  withdrawalId,
  currentStatus,
  statusType
}: WithdrawalStatusModalProps) {
  const [note, setNote] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  
  if (currentStatus !== 'pending') {
    return null
  }

  const statusConfig = {
    completed: {
      title: "Xác nhận thanh toán",
      description: "Đánh dấu giao dịch này đã được thanh toán thành công?",
      confirmText: "Xác nhận thanh toán",
      color: "green",
      icon: CheckCircle2
    },
    rejected: {
      title: "Từ chối yêu cầu",
      description: "Bạn muốn từ chối yêu cầu rút tiền này?",
      confirmText: "Xác nhận từ chối",
      color: "red",
      icon: XCircle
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
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-full bg-${config.color}-100`}>
              <StatusIcon className={`h-5 w-5 text-${config.color}-600`} />
            </div>
            <DialogTitle>{config.title}</DialogTitle>
          </div>
        </DialogHeader>

        <div className="py-4 space-y-4">
          <p className="text-gray-600">{config.description}</p>
          
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-amber-800 flex items-start gap-2">
            <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium">Lưu ý quan trọng</p>
              <p className="text-sm mt-1">
                {statusType === 'completed' 
                  ? "Hãy đảm bảo bạn đã thực hiện chuyển khoản thành công trước khi xác nhận." 
                  : "Việc từ chối sẽ trả lại tiền vào số dư tài khoản của cộng tác viên."}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="note" className="text-sm font-medium">
              Ghi chú (không bắt buộc)
            </label>
            <Textarea
              id="note"
              placeholder={statusType === 'completed' 
                ? "Ví dụ: Đã chuyển khoản ngày 25/10/2023 từ tài khoản 19xxxxxx54"
                : "Nhập lý do từ chối yêu cầu rút tiền này..."
              }
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="min-h-[100px] resize-none"
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button 
            variant="outline" 
            onClick={onClose}
            disabled={isProcessing}
          >
            Hủy
          </Button>
          <Button 
            onClick={handleConfirm} 
            className={`bg-${config.color}-600 hover:bg-${config.color}-700`}
            disabled={isProcessing}
          >
            {isProcessing ? "Đang xử lý..." : config.confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
