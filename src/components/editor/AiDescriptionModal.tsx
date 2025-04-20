"use client"

import { useState } from "react";
import { Loader2, X } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { generateProductDescriptionGemini } from "@/lib/ai-service";
import type { IProductInput } from "@/types";
import { formatMoney } from "@/lib/utils";

interface AiDescriptionModalProps {
    isOpen: boolean;
    onClose: () => void;
    productData: IProductInput;
    onGenerateDescription: (description: string) => void;
}

const AiDescriptionModal = ({
    isOpen,
    onClose,
    productData,
    onGenerateDescription,
}: AiDescriptionModalProps) => {
    const [additionalInfo, setAdditionalInfo] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleGenerate = async () => {
        setIsLoading(true);
        setError("");

        try {
            const description = await generateProductDescriptionGemini(productData, additionalInfo);
            onGenerateDescription(description);
            onClose();
        } catch (err) {
            setError("Đã xảy ra lỗi khi tạo mô tả. Vui lòng thử lại sau.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center justify-between">
                        <span>Tạo mô tả sản phẩm với AI</span>
                        <Button variant="ghost" size="icon" onClick={onClose}>
                            <X className="h-4 w-4" />
                        </Button>
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">
                            AI sẽ tạo mô tả sản phẩm dựa trên thông tin bạn đã nhập. Bạn có thể thêm
                            thông tin bổ sung để giúp AI tạo mô tả chính xác hơn.
                        </p>

                        <div className="rounded-md bg-slate-50 p-3 text-sm">
                            <p><span className="font-semibold">Thông tin sản phẩm:</span></p>
                            <ul className="list-disc pl-5 space-y-1 mt-1">
                                <li>Tên: {productData?.name || "Chưa có"}</li>
                                <li>Giá: {productData?.price !== 0 ? `${formatMoney(productData.price)}` : "Miễn phí"}</li>
                                {productData?.color && <li>Màu sắc: {productData.color}</li>}
                                {productData?.material && <li>Chất liệu: {productData.material}</li>}
                                {productData?.dimensions && <li>Kích thước: {productData.dimensions}</li>}
                            </ul>
                        </div>
                    </div>

                    <Textarea
                        value={additionalInfo}
                        onChange={(e) => setAdditionalInfo(e.target.value)}
                        placeholder="Nhập thông tin bổ sung để giúp AI tạo mô tả chính xác hơn..."
                        className="min-h-[120px]"
                    />

                    {error && <p className="text-sm text-red-500">{error}</p>}

                    <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={onClose} disabled={isLoading}>
                            Hủy
                        </Button>
                        <Button onClick={handleGenerate} disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Đang tạo...
                                </>
                            ) : (
                                'Tạo mô tả'
                            )}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default AiDescriptionModal;
