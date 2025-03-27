import React from 'react';
import { XCircle, Trash2, AlertTriangle, CheckCircle, HelpCircle } from 'lucide-react';
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogFooter,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type ActionType = 'delete' | 'confirm' | 'warning' | 'info';

interface ConfirmActionProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    title: string;
    description: string;
    itemName?: string;
    actionType?: ActionType;
    confirmText?: string;
    cancelText?: string;
    handleAction: () => void;
    confirmButtonClassName?: string;
    cancelButtonClassName?: string;
}

const ConfirmAction = ({
    isOpen,
    setIsOpen,
    title,
    description,
    itemName = '',
    actionType = 'confirm',
    confirmText,
    cancelText,
    handleAction,
    confirmButtonClassName = '',
    cancelButtonClassName = '',
}: ConfirmActionProps) => {
    const actionConfig = {
        delete: {
            icon: <Trash2 className="h-10 w-10 text-red-500" />,
            color: 'bg-red-500',
            hoverColor: 'hover:bg-red-600',
            shadowColor: 'shadow-red-500/20 hover:shadow-red-500/30',
            pulseColor: 'bg-red-100',
            defaultConfirmText: 'Xác nhận xóa',
            defaultCancelText: 'Hủy bỏ',
            confirmIcon: <Trash2 className="mr-2 h-4 w-4" />,
            cancelIcon: <XCircle className="mr-2 h-4 w-4" />
        },
        confirm: {
            icon: <CheckCircle className="h-10 w-10 text-green-500" />,
            color: 'bg-green-500',
            hoverColor: 'hover:bg-green-600',
            shadowColor: 'shadow-green-500/20 hover:shadow-green-500/30',
            pulseColor: 'bg-green-100',
            defaultConfirmText: 'Xác nhận',
            defaultCancelText: 'Hủy bỏ',
            confirmIcon: <CheckCircle className="mr-2 h-4 w-4" />,
            cancelIcon: <XCircle className="mr-2 h-4 w-4" />
        },
        warning: {
            icon: <AlertTriangle className="h-10 w-10 text-amber-500" />,
            color: 'bg-amber-500',
            hoverColor: 'hover:bg-amber-600',
            shadowColor: 'shadow-amber-500/20 hover:shadow-amber-500/30',
            pulseColor: 'bg-amber-100',
            defaultConfirmText: 'Tiếp tục',
            defaultCancelText: 'Quay lại',
            confirmIcon: <CheckCircle className="mr-2 h-4 w-4" />,
            cancelIcon: <XCircle className="mr-2 h-4 w-4" />
        },
        info: {
            icon: <HelpCircle className="h-10 w-10 text-blue-500" />,
            color: 'bg-blue-500',
            hoverColor: 'hover:bg-blue-600',
            shadowColor: 'shadow-blue-500/20 hover:shadow-blue-500/30',
            pulseColor: 'bg-blue-100',
            defaultConfirmText: 'Đồng ý',
            defaultCancelText: 'Đóng',
            confirmIcon: <CheckCircle className="mr-2 h-4 w-4" />,
            cancelIcon: <XCircle className="mr-2 h-4 w-4" />
        }
    };

    const config = actionConfig[actionType];
    
    return (
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
            <AlertDialogContent className="max-w-[440px] rounded-2xl shadow-xl p-6">
                <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                    <div className="relative">
                        <div className={`absolute inset-0 rounded-full ${config.pulseColor} blur-xl animate-pulse`} />
                        <div className="relative h-24 w-24 rounded-full bg-white shadow-lg flex items-center justify-center">
                            {config.icon}
                        </div>
                    </div>
                </div>

                <AlertDialogHeader className="pt-12">
                    <AlertDialogTitle className="text-xl font-semibold text-center">
                        {title.replace('{itemName}', itemName)}
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-gray-600 text-center mt-4 space-y-2">
                        <span>
                            {description.replace('{itemName}', itemName)}
                        </span>
                    </AlertDialogDescription>
                    {actionType === 'delete' && (
                        <p className="text-red-500 font-medium text-center mt-3">
                            Dữ liệu này sẽ bị xóa vĩnh viễn
                        </p>
                    )}
                </AlertDialogHeader>

                <AlertDialogFooter className="mt-8 space-y-3">
                    <div className="flex gap-3 justify-center w-full">
                        <Button
                            variant="outline"
                            className={`flex-1 max-w-[160px] border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 ${cancelButtonClassName}`}
                            onClick={() => setIsOpen(false)}
                        >
                            {config.cancelIcon}
                            {cancelText || config.defaultCancelText}
                        </Button>
                        <Button
                            onClick={() => {
                                handleAction();
                                setIsOpen(false);
                            }}
                            className={`flex-1 max-w-[160px] ${config.color} ${config.hoverColor} rounded-xl text-white shadow-lg ${config.shadowColor} transition-all duration-300 ${confirmButtonClassName}`}
                        >
                            {config.confirmIcon}
                            {confirmText || config.defaultConfirmText}
                        </Button>
                    </div>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default ConfirmAction;