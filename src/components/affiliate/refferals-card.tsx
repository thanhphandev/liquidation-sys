'use client'

import React, { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "react-hot-toast";
import {
    ClipboardCopy,
    Share2,
    Download,
    Facebook,
    Twitter,
    Linkedin
} from 'lucide-react';
import { QRCodeSVG } from "qrcode.react";
import { ModalAction } from '../widgets/modal-action';
import { formatMoney } from '@/lib/utils'

interface ReferralCardProps {
    referralCode: string;
    programName?: string;
    rewardDescription?: string;
    totalReferrals: number;
    totalEarnings: number;
}

const ReferralCard = ({
    referralCode,
    programName = "Chương trình cho Cộng tác viên",
    rewardDescription = "Earn rewards for every successful referral!",
    totalReferrals = 0,
    totalEarnings = 0,
}: ReferralCardProps) => {
    const [showShareModal, setShowShareModal] = useState(false);
    const qrRef = useRef<SVGSVGElement | null>(null);
    const referralLink = `${process.env.NEXT_PUBLIC_APP_URL}/?ref=${referralCode.toLowerCase()}`;

    const copyToClipboard = (text: string, successMessage: string) => {
        navigator.clipboard.writeText(text);
        toast.success(successMessage, {
            style: {
                background: '#4a90e2',
                color: 'white',
            },
            iconTheme: {
                primary: 'white',
                secondary: '#4a90e2',
            },
        });
    };

    const socialShareLinks = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`,
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`Check out this referral code: ${referralCode}`)}&url=${encodeURIComponent(referralLink)}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(referralLink)}`
    };

    const handleSocialShare = (platform: keyof typeof socialShareLinks) => {
        window.open(socialShareLinks[platform], '_blank', 'width=600,height=400');
        setShowShareModal(false);
    };

    const downloadQRCode = () => {
        if (!qrRef.current) return;

        const svgData = new XMLSerializer().serializeToString(qrRef.current);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx?.drawImage(img, 0, 0);
            const pngFile = canvas.toDataURL("image/png");

            const downloadLink = document.createElement("a");
            downloadLink.download = "referral-qr-code.png";
            downloadLink.href = pngFile;
            downloadLink.click();
        };

        img.src = "data:image/svg+xml;base64," + btoa(svgData);
    };

    return (
        <>
            <div className="overflow-hidden rounded-xl shadow-lg border border-gray-100 bg-white">
                {/* Header with gradient background */}
                <div className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 text-white p-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-2xl font-bold">{programName}</h2>
                            <p className="text-sm text-blue-100 mt-1">{rewardDescription}</p>
                        </div>
                        <div className="bg-white p-2 rounded-lg shadow-md">
                            <QRCodeSVG
                                value={referralLink}
                                size={64}
                                ref={qrRef}
                                className="cursor-pointer"
                                onClick={() => downloadQRCode()}
                            />
                        </div>
                    </div>
                </div>

                {/* Content area */}
                <div className="p-6 space-y-6">
                    {/* Referral code section */}
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Mã giới thiệu</label>
                            <div className="flex items-center space-x-2">
                                <Input
                                    value={referralCode}
                                    readOnly
                                    className="flex-grow font-mono bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
                                />
                                <Button
                                    size="icon"
                                    variant="outline"
                                    onClick={() => copyToClipboard(referralCode, "Đã sao chép mã giới thiệu!")}
                                    className="text-blue-600 hover:bg-blue-50 border-blue-200 hover:border-blue-400 transition-all"
                                >
                                    <ClipboardCopy className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Referral link section */}
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Liên kết giới thiệu</label>
                            <div className="flex items-center space-x-2">
                                <Input
                                    value={referralLink}
                                    readOnly
                                    className="flex-grow text-xs font-mono bg-gray-50 border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300"
                                />
                                <Button
                                    size="icon"
                                    variant="outline"
                                    onClick={() => copyToClipboard(referralLink, "Đã sao chép liên kết giới thiệu!")}
                                    className="text-indigo-600 hover:bg-indigo-50 border-indigo-200 hover:border-indigo-400 transition-all"
                                >
                                    <ClipboardCopy className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Stats area - optional */}
                    <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="bg-blue-50 p-4 rounded-lg text-center">
                            <p className="text-sm text-blue-600 font-medium">Lượt chia sẻ</p>
                            <p className="text-2xl font-bold text-blue-700">{totalReferrals}</p>
                        </div>
                        <div className="bg-indigo-50 p-4 rounded-lg text-center">
                            <p className="text-sm text-indigo-600 font-medium">Phần thưởng</p>
                            <p className="text-2xl font-bold text-indigo-700">{formatMoney(totalEarnings)}</p>
                        </div>
                    </div>
                </div>

                {/* Footer with actions */}
                <div className="p-6 pt-0 flex flex-col sm:flex-row gap-3">
                    <Button
                        className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 transition-all"
                        onClick={() => setShowShareModal(true)}
                    >
                        <Share2 className="mr-2 h-4 w-4" /> Chia sẻ ngay
                    </Button>
                    <Button
                        variant="outline"
                        className="flex-1 border-indigo-200 text-indigo-600 hover:bg-indigo-50"
                        onClick={() => downloadQRCode()}
                    >
                        <Download className="mr-2 h-4 w-4" /> Tải mã QR
                    </Button>
                </div>
            </div>

            {/* Share Modal */}
            <ModalAction title="Chia sẻ mã giới thiệu" isOpen={showShareModal} setIsOpen={setShowShareModal}>
                <div className="flex flex-col space-y-4 p-6">
                    <p className="text-center text-gray-600 mb-2">Chọn nền tảng để chia sẻ mã giới thiệu của bạn</p>
                    <div className="flex justify-center space-x-4">
                        <Button
                            variant="outline"
                            size="lg"
                            onClick={() => handleSocialShare('facebook')}
                            className="w-16 h-16 text-blue-600 hover:bg-blue-50 border-blue-200 rounded-xl"
                        >
                            <Facebook className="h-8 w-8" />
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            onClick={() => handleSocialShare('twitter')}
                            className="w-16 h-16 text-sky-500 hover:bg-sky-50 border-sky-200 rounded-xl"
                        >
                            <Twitter className="h-8 w-8" />
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            onClick={() => handleSocialShare('linkedin')}
                            className="w-16 h-16 text-blue-700 hover:bg-blue-50 border-blue-200 rounded-xl"
                        >
                            <Linkedin className="h-8 w-8" />
                        </Button>
                    </div>
                    
                    <div className="pt-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">Hoặc sao chép liên kết:</p>
                        <div className="flex items-center space-x-2">
                            <Input
                                value={referralLink}
                                readOnly
                                className="flex-grow text-sm font-mono bg-gray-50 border-gray-200"
                            />
                            <Button
                                size="icon"
                                variant="outline"
                                onClick={() => copyToClipboard(referralLink, "Đã sao chép liên kết giới thiệu!")}
                                className="text-indigo-600 hover:bg-indigo-50 border-indigo-200"
                            >
                                <ClipboardCopy className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </ModalAction>
        </>
    );
};

export default ReferralCard;